import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { DubStudio } from "@/components/speak/DubStudio";
import { DUB_SCENES, getDubScene } from "@/data/dub-scenes";

export function generateStaticParams() {
  return DUB_SCENES.map((scene) => ({ scene: scene.slug }));
}

export async function generateMetadata({ params }: PageProps<"/speak/dub/[scene]">): Promise<Metadata> {
  const scene = getDubScene((await params).scene);
  return { title: `${scene?.title ?? "Dub it"} · Shadowing English` };
}

// One short scene to speak over.
export default async function DubPage({ params }: PageProps<"/speak/dub/[scene]">) {
  const scene = getDubScene((await params).scene);
  if (!scene) notFound();
  return (
    <AppShell active="/speak">
      <PageMain width="md">
        <PageHeader
          title={scene.title}
          parents={[
            { label: "Speaking", href: "/speak" },
            { label: "Dub it", href: "/speak/dub" },
          ]}
          tagline={scene.intro}
          info={
            <p>
              Watch the scene, practise its lines one by one, then turn the sound off and speak them all in time with the picture. You play every
              part. Your recording stays on this device and is gone when you leave the page. Scene from {scene.channel} on YouTube.
            </p>
          }
        />
        <DubStudio key={scene.slug} scene={scene} />
      </PageMain>
    </AppShell>
  );
}
