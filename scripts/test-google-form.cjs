const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  module._compile(outputText, filename);
};

const { GET } = require("../app/register/route.ts");
const { POST } = require("../app/api/checkout/create/route.ts");
process.env.FORM_ID = "https://forms.gle/Example123";

const registration = GET();
assert.equal(registration.status, 308);
assert.equal(registration.headers.get("location"), "/buildathon");
assert.equal(POST().status, 410);
console.log("PASS: legacy registration opens the Prodathon overview and new individual checkout is closed.");
