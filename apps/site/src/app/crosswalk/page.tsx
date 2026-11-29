import type { Metadata } from "next";
import { ProjectLogo } from "@/components/project-logo";
import { ButtonExternal, ButtonLink, Section, Tag } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

const liveUrl = "https://crosswalk.nilaygautam.com";

export const metadata: Metadata = pageMetadata({
  path: "/crosswalk/",
  title: "Crosswalk",
  description:
    "Put your datasets on a canvas, describe the file you want, confirm the plan, and get that file without writing code.",
});

/** Crosswalk's page: what it does, then one clear way out to the live app. */
export default function CrosswalkPage() {
  return (
    <Section className="flex flex-1 flex-col justify-center">
      <div>
        <Tag accent>Live</Tag>
        <h1 className="mt-6">
          <ProjectLogo name="Crosswalk" className="text-[clamp(2.25rem,1.75rem_+_3vw,4.25rem)]" />
        </h1>
        <p className="mt-6 max-w-reading text-lead text-muted">
          Put your datasets on a canvas and describe the file you want. Confirm a plan you can see,
          and get that file back without writing code or waiting on a research assistant.
        </p>
        <p className="mt-4 max-w-reading text-muted">
          A small command reads the files on your computer and sends only column names and a profile
          of each column. Join, enrich, analyze, and build new datasets, and the files are written
          in your own folder. I built it first for my professor at Iowa State.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonExternal href={liveUrl}>Open Crosswalk</ButtonExternal>
          <ButtonLink href="/" variant="secondary">
            Back home
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
