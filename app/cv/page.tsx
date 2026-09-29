"use client";

import { motion, type Variants } from "framer-motion";
import { cv } from "@/data/cv";
import Nav from "../components/Nav";
import { useLineReveal, lineMask } from "../components/motion";
import PrintButton from "./PrintButton";

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const child: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// Section headlines are anchored the three ways the home page uses:
// on the gutter (ABOUT ME), off the right edge (PROJECTS), off the left (LET'S WORK)
type Anchor = "gutter" | "right" | "left";

const headlineClass: Record<Anchor, string> = {
  gutter: "gutter-x",
  right: "",
  left: "-ml-[0.06em]",
};

const lineClass: Record<Anchor, string> = {
  gutter: "block",
  right: "block text-right -mr-[0.2em]",
  left: "block",
};

function Section({
  title,
  anchor,
  children,
}: {
  title: string;
  anchor: Anchor;
  children: React.ReactNode;
}) {
  const line = useLineReveal();

  return (
    <motion.section
      variants={parent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="mt-[var(--space-section)]"
    >
      <h2 className={`text-headline ${headlineClass[anchor]}`}>
        <span className={lineMask}>
          <motion.span custom={0} variants={line} className={lineClass[anchor]}>
            {title}
          </motion.span>
        </span>
      </h2>
      <div className="gutter-x mt-8 md:mt-[3.3vw]">{children}</div>
    </motion.section>
  );
}

// One role / degree. Desktop spreads it over the four columns — years (mono),
// organisation, title, notes. Mobile stacks years / org / title in the left
// column with the notes on the right, like the project rows.
function Entry({
  years,
  org,
  place,
  title,
  notes,
}: {
  years: string;
  org: string;
  place?: string;
  title: string;
  notes: string[];
}) {
  return (
    <motion.li variants={child} className="grid-swiss items-baseline text-body">
      <div className="flex flex-col gap-1 md:contents">
        <p className="md:col-start-3 md:row-start-1">{title}</p>
        <p className="md:col-start-2 md:row-start-1">
          {org}
          {place ? <span className="block mt-1 text-mono-label">{place}</span> : null}
        </p>
        <p className="font-mono lowercase md:col-start-1 md:row-start-1">{years}</p>
      </div>
      {notes.length > 0 ? (
        <div className="md:col-start-4 md:row-start-1 flex flex-col gap-3 hyphens-auto md:hyphens-manual">
          {notes.map((note, i) => (
            <p key={i}>{note}</p>
          ))}
        </div>
      ) : null}
    </motion.li>
  );
}

const details = [
  { label: "name", value: "Andri Vogt" },
  { label: "based", value: cv.location },
  { label: "email", value: `[ ${cv.email} ]`, href: `mailto:${cv.email}` },
  { label: "updated", value: cv.updated },
];

export default function CVPage() {
  const line = useLineReveal();

  return (
    <main className="cv">
      <Nav />

      {/* hero — CURRICULUM runs off the left edge, VITAE off the right, like ANDRI / VOGT */}
      <motion.section
        variants={parent}
        initial="hidden"
        animate="show"
        className="pt-[calc(var(--space-section)_+_env(safe-area-inset-top))]"
      >
        <h1 className="text-headline">
          <span className={lineMask}>
            <motion.span custom={0} variants={line} className="block -ml-[0.06em]">
              Curriculum
            </motion.span>
          </span>
          <span className={lineMask}>
            <motion.span custom={1} variants={line} className="block text-right -mr-[0.2em]">
              Vitae
            </motion.span>
          </span>
        </h1>

        {/* details — same label | value rows as the contact section */}
        <ul className="gutter-x flex flex-col items-start gap-y-5 md:gap-y-6 text-body mt-8 md:mt-[4.8vw]">
          {details.map((row) => (
            <motion.li key={row.label} variants={child}>
              {row.href ? (
                <a href={row.href} className="label-row invert-row">
                  <span>{row.label}</span>
                  <span>{row.value}</span>
                </a>
              ) : (
                <div className="label-row">
                  <span>{row.label}</span>
                  <span>{row.value}</span>
                </div>
              )}
            </motion.li>
          ))}
          <motion.li variants={child} className="label-row">
            <span aria-hidden />
            <PrintButton />
          </motion.li>
        </ul>
      </motion.section>

      {/* profile — left column, justified, like the about copy */}
      <Section title="Profile" anchor="gutter">
        <div className="grid-swiss">
          {cv.summary ? (
            <motion.p
              variants={child}
              className="text-body text-justify hyphens-auto md:hyphens-manual"
            >
              {cv.summary}
            </motion.p>
          ) : null}
        </div>
      </Section>

      <Section title="Experience" anchor="right">
        <ul className="flex flex-col gap-y-12 md:gap-y-[4vw]">
          {cv.experience.map((role, i) => (
            <Entry
              key={`${role.company}-${i}`}
              years={`${role.start} — ${role.end}`}
              org={role.company}
              place={role.location}
              title={role.role}
              notes={role.bullets}
            />
          ))}
        </ul>
      </Section>

      <Section title="Education" anchor="left">
        <ul className="flex flex-col gap-y-12 md:gap-y-[4vw]">
          {cv.education.map((entry, i) => (
            <Entry
              key={`${entry.institution}-${i}`}
              years={`${entry.start} — ${entry.end}`}
              org={entry.institution}
              place={entry.location}
              title={entry.degree}
              notes={entry.notes ? [entry.notes] : []}
            />
          ))}
        </ul>
      </Section>

      {/* skills — group in mono on col 1, items across the rest */}
      <Section title="Skills" anchor="gutter">
        <ul className="flex flex-col gap-y-6 md:gap-y-8">
          {cv.skills.map((group) => (
            <motion.li
              key={group.group}
              variants={child}
              className="grid-swiss items-baseline text-body"
            >
              <p className="font-mono lowercase">{group.group}</p>
              <p className="md:col-span-3">{group.items.join(" / ")}</p>
            </motion.li>
          ))}
        </ul>
      </Section>

      <footer className="gutter-x mt-[var(--space-section)] pb-[max(var(--gutter),env(safe-area-inset-bottom))] text-mono-label">
        &copy; 2026 all rights reserved
      </footer>
    </main>
  );
}
