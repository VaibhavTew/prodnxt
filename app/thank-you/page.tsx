import { redirect } from "next/navigation";

// Old signup bookmarks must not claim a registration has been saved.
export default function ThankYou() {
  redirect("/register");
}
