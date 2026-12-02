import type { Metadata } from "next";
import { SpeakIndex } from "@/components/speak/SpeakIndex";

export const metadata: Metadata = { title: "Speaking · Shadowing English" };

export default function SpeakPage() {
  return <SpeakIndex tab="ai" />;
}
