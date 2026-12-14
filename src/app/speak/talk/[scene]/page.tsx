import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudyTimer } from "@/components/StudyTimer";
import { SpeakIndex, toSceneCard } from "@/components/speak/SpeakIndex";
import { TalkScreen } from "@/components/speak/TalkScreen";
import { TALK_SCENES } from "@/data/talk-scenes";

const getScene = (slug: string) => TALK_SCENES.find((scene) => scene.slug === slug);

export function generateStaticParams() {
  return TALK_SCENES.map((scene) => ({ scene: scene.slug }));
}

export async function generateMetadata({ params }: PageProps<"/speak/talk/[scene]">): Promise<Metadata> {
  const scene = getScene((await params).scene);
  return { title: `${scene?.title ?? "Talk with AI"} · Shadowing English` };
}

// One situation to play with the AI, over the list of them.
export default async function TalkPage({ params }: PageProps<"/speak/talk/[scene]">) {
  const scene = getScene((await params).scene);
  if (!scene) notFound();
  return (
    <SpeakIndex>
      <StudyTimer />
      <TalkScreen scene={toSceneCard(scene)} />
    </SpeakIndex>
  );
}
