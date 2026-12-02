const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "prodnxt-partner-"));
process.env.DATA_DIR = dataDir;
delete process.env.FORM_WEBHOOK_URL;
delete process.env.ADMIN_EMAIL;
process.env.RESEND_API_KEY = "re_mock_test";
process.env.EMAIL_FROM = "ProdNxt Academy <help@prodnxt.in>";

let authorized = false;
const load = Module._load;
Module._load = function (name, parent, main) {
  if (name === "server-only") return {};
  if (name === "@/lib/auth") return { isAdmin: async () => authorized };
  if (name.startsWith("@/")) name = path.join(__dirname, "..", name.slice(2));
  return load.call(this, name, parent, main);
};
require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename);
};

const { partnerPayload, PartnerValidationError } = require("../lib/partner-submissions.ts");
const { listRecords } = require("../lib/store.ts");
const { POST } = require("../app/api/lead/route.ts");
const { GET } = require("../app/api/admin/records/route.ts");
const { AUDIENCES } = require("../lib/partners.ts");

const input = {
  type: "partner", name: " Test Partner ", email: " Partner@Example.Invalid ",
  organization: "Test College", role: "Faculty", phone: "+91 (98765) 43210",
  message: "A campus event", partnerType: "college", offering: AUDIENCES.college.offerings[0].id,
};
const expected = {
  name: "Test Partner", email: "partner@example.invalid", college: "Test College",
  role: "Faculty", phone: "919876543210", description: "[College]\nA campus event",
  interested: AUDIENCES.college.offerings[0].title,
};
const request = (body) => new Request("http://localhost/api/lead", {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
});

const notifications = [];
global.fetch = async (url, options) => {
  notifications.push({
    url: String(url),
    body: JSON.parse(options.body),
    savedCount: (await listRecords("partners")).length,
  });
  return new Response(null, { status: 200 });
};

(async () => {
  assert.deepEqual(partnerPayload(input), expected);
  const optional = partnerPayload({ ...input, role: "", phone: "", offering: "", message: "" });
  assert.equal(optional.phone, "");
  assert.equal(optional.role, "");
  assert.equal(optional.interested, "General enquiry");
  for (const phone of ["-------", "123", "1234567890123456", "98abc76543210"]) {
    assert.throws(() => partnerPayload({ ...input, phone }), PartnerValidationError);
  }
  assert.throws(() => partnerPayload({ ...input, partnerType: "invalid" }), PartnerValidationError);
  assert.throws(() => partnerPayload({ ...input, offering: AUDIENCES.company.offerings[0].id }), PartnerValidationError);

  assert.equal((await POST(request(input))).status, 200);
  const [record] = await listRecords("partners");
  const { id, createdAt, ...fields } = record;
  assert.ok(id);
  assert.ok(createdAt);
  assert.deepEqual(fields, expected);
  assert.equal(notifications.length, 1);
  const [notification] = notifications;
  assert.equal(notification.url, "https://api.resend.com/emails");
  assert.equal(notification.savedCount, 1);
  assert.deepEqual(notification.body.to, ["help@prodnxt.in"]);
  assert.equal(notification.body.from, "ProdNxt Academy <help@prodnxt.in>");
  assert.match(notification.body.subject, /New partnership enquiry/);
  for (const value of [expected.name, expected.email, expected.college, "A campus event"]) {
    assert.ok(notification.body.html.includes(value));
  }

  assert.equal((await POST(request({ ...input, phone: "-------" }))).status, 400);
  assert.equal((await POST(request({ ...input, offering: "invalid" }))).status, 400);
  assert.equal((await POST(request({ ...input, type: "contact" }))).status, 200);
  assert.equal((await listRecords("leads")).length, 1);
  assert.equal((await listRecords("partners")).length, 1);
  assert.equal(notifications.length, 1);

  const recordsUrl = "http://localhost/api/admin/records?collection=partners";
  assert.equal((await GET(new Request(recordsUrl))).status, 401);
  authorized = true;
  assert.deepEqual(await (await GET(new Request(recordsUrl))).json(), [record]);
  const csv = await GET(new Request(recordsUrl + "&format=csv"));
  assert.match(csv.headers.get("content-type"), /text\/csv/);
  assert.ok((await csv.text()).includes(expected.college));

  console.log("PASS: local partnership storage, one email after save, validation, and authenticated records and CSV.");
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  for (const file of fs.readdirSync(dataDir)) fs.unlinkSync(path.join(dataDir, file));
  fs.rmdirSync(dataDir);
});
