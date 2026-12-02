import { redirect } from "next/navigation";

// Topics used to be a tab of their own; they are on the Speaking page now.
export default function SpeakTopicsPage() {
  redirect("/speak#topics");
}
