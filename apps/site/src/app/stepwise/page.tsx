import type { Metadata } from "next";
import { ProjectLogo } from "@/components/project-logo";
import { ButtonExternal, ButtonLink, Section, Tag } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

const liveUrl = "https://stepwise.nilaygautam.com";

export const metadata: Metadata = pageMetadata({
  path: "/stepwise/",
  title: "Stepwise",
  description:
    "Upload a long lab manual, answer it in short steps, and download the original file with every answer in the right place.",
});

/** Stepwise's page: what it does, then one clear way out to the live app. */
export default function StepwisePage() {
  return (
    <Section className="flex flex-1 flex-col justify-center">
      <div>
        <Tag accent>Live</Tag>
        <h1 className="mt-6">
          <ProjectLogo name="Stepwise" className="text-[clamp(2.25rem,1.75rem_+_3vw,4.25rem)]" />
        </h1>
        <p className="mt-6 max-w-reading text-lead text-muted">
          Upload a long lab manual and follow short steps that ask for each answer once. When you're
          done, download the original file with every answer in the right place.
        </p>
        <p className="mt-4 max-w-reading text-muted">
          It reads the manual, works out what each question needs, and writes your answers back into
          the same document, so the lab you hand in looks like the one you were given.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonExternal href={liveUrl}>Open Stepwise</ButtonExternal>
          <ButtonLink href="/" variant="secondary">
            Back home
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
