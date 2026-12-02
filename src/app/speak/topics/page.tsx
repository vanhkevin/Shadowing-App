import type { Metadata } from "next";
import { SpeakIndex } from "@/components/speak/SpeakIndex";

export const metadata: Metadata = { title: "Talk about it · Shadowing English" };

export default function SpeakTopicsPage() {
  return <SpeakIndex tab="about" />;
}
