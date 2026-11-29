import type { Metadata } from "next";
import { ButtonLink, Section, Tag } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/wip/",
    title: "Ticket to Ride Calculator",
    description:
      "Take a photo of a finished Ticket to Ride board and get every player's final score. Still being built.",
  }),
  robots: { index: false, follow: true },
};

/** The in-progress project's page until it ships on its own subdomain. */
export default function WorkInProgressPage() {
  return (
    <Section className="flex flex-1 flex-col justify-center">
      <div>
        <Tag accent>In progress</Tag>
        <h1 className="mt-6 max-w-[16ch] font-bold font-display text-title text-fg">
          Ticket to Ride Calculator
        </h1>
        <p className="mt-6 max-w-reading text-lead text-muted">
          A simple computer vision calculator for the end of a game of Ticket to Ride. Take a photo
          of the board and it works out everyone's end-of-game total, so nobody has to tally it by
          hand.
        </p>
        <p className="mt-4 max-w-reading text-muted">
          It isn't live yet. When it ships, it will run on its own subdomain of nilaygautam.com.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
