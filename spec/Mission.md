# Mission

## Why this exists

nilaygautam.com is my home on the internet.
It is a short, honest introduction to who I am and a place where my projects actually run, not just screenshots of them.
Anyone who lands here should understand who I am in under ten seconds and be one click away from using something I built.

## Who it is for

- Recruiters and hiring managers deciding whether to talk to me.
- Engineers who want to see how I think and build.
- Friends, collaborators, and anyone curious about what I am working on.

## Voice

All copy is in the first person.
Site copy lives in `content/`: `about.md`, `now.md`, one file per role in `experience/`, and essays in `essays/`.
The name, hero sentence, email, and links live in `apps/site/src/site.ts`.

## Structure

### Home (`/`)

One page that reads top to bottom:

1. **Hero.**
   A photo of me, my name, and one short sentence.
   Two buttons sit under the sentence: **About** and **Contact**.
   Under the buttons, two facts lines: the `headline` in `content/about.md`, and a work line built from the Experience entries (the next role to start, otherwise the latest current role), so it never goes stale.
2. **Projects.**
   A slight scroll below the hero.
   Each project shows a name, a one-line description, and a link to where it runs.
3. **Now.**
   The last section of the page.
   What I am focused on right now, with the date it was last updated.

### Top nav

- **Experience**
- **Essays**

About is not in the nav.
It is reached from the button in the hero.

### Pages

| Page             | Path             | Purpose                                                                                   |
| ---------------- | ---------------- | ----------------------------------------------------------------------------------------- |
| Home             | `/`              | Hero, projects, and Now.                                                                  |
| About            | `/about`         | A paragraph about me, a short facts list, and links to Experience and Essays.             |
| Experience       | `/experience`    | A list of my experiences that works as a live resume. No PDF and no separate resume page. |
| Essays           | `/essays`        | A dated list of essays.                                                                   |
| Essay            | `/essays/<slug>` | A single essay.                                                                           |
| Stepwise         | `/stepwise`      | What Stepwise does, with a button to the live app on its subdomain.                       |
| Crosswalk        | `/crosswalk`     | What Crosswalk does, with a button to the live app on its subdomain.                      |
| Work in progress | `/wip`           | The in-progress project's page until it ships on its own subdomain.                       |

### Contact

- The footer on every page shows `Contact: hello@nilaygautam.com`, and clicking the address copies it.
- The **Contact** button in the hero opens into the email address on the first click and copies it on the next, showing a check and "Copied" for a few seconds.
- The footer also links GitHub and LinkedIn.
- No mailto links, and no copyright line, since copyright applies without a notice.
- No contact form.

### Projects

Each project runs live on its own subdomain, for example `project.nilaygautam.com`.
The projects section links each live project to its page on this site, which links out to the live app.
A live project is shown by its own logo or wordmark wherever its name appears, as the company logos are on Experience.
A project that has not shipped yet is listed by name as in progress and links to `/wip`.

### Photo

The hero photo is `apps/site/assets/portrait-source.jpg`, a 4:5 crop of my beach photo with my dogs, with location metadata stripped.
The About page photo is `apps/site/assets/night-source.jpg`, a 4:5 crop of a night photo on the beach with my dogs.
Photos are listed in `apps/site/src/photos.json`.
Run `pnpm --filter @nilaygautam/site images` after adding or replacing one.
A portrait without a cap and sunglasses may replace it later.

## Design direction

Heavily inspired by devrev.ai and amargautam.com.

- **Minimalist and not slop.**
  Every element earns its place.
  No stock illustrations, no gradient blobs, no generic AI-template hero, no filler copy.
- **Dark only.**
  One carefully tuned dark theme, near-black background, off-white text, a single restrained accent.
- **Bold typography.**
  Large, confident headlines in Inter Tight, a free stand-in for DevRev's LL Unica77.
  Typography does the work that imagery does on other sites.
- **Grid and technical feel.**
  Thin rules and edge rails carry the structure.
  Dates and status tags are set in Geist Sans with tabular figures; monospace is only for code.
  No decorative grid backgrounds, section numbers, or labels above headings.
- **Subtle motion.**
  Precise hover and focus states.
  No entrance animation repeated on every section.
  All motion respects `prefers-reduced-motion`.
- **Text-first layout.**
  A single readable column for content, with the grid used for structure, not clutter.
- **Pixel perfect.**
  Alignment, spacing, and type scale follow a system with no one-off values.

## Principles

- **Real over pretend.**
  A project is only listed when it runs.
- **Fast by default.**
  The site should feel instant on a slow phone.
- **Owned content.**
  Writing lives as files in this repo, not in a third-party platform.
- **Cheap to keep alive.**
  Nothing runs 24/7.
  Projects scale to zero when no one is using them.
- **Modern, employable craft.**
  The codebase itself is a portfolio piece and uses tools that teams hire for.

## Non-goals

- No CMS, no admin panel, no comments.
- No analytics that need a cookie banner.
- No email newsletter and no RSS feed.
- No light mode.

## Success looks like

- A visitor can name who I am and what I do after one screen.
- Every listed project opens and works from its subdomain.
- Lighthouse scores of 100 for accessibility, best practices, and SEO, and at least 95 for performance on simulated mobile.
- Monthly Azure spend stays within the student credit.
