"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { cv, type CVEntry } from "@/data/cv";
import portrait from "@/assets/DSC00688.jpg";
import Nav from "../components/Nav";
import PrintButton from "./PrintButton";

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const child: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// The CV is the A4 design (Figma "A4 / 01 Classic – v2") set in --u, one
// design pixel: it scales with the body text on screen and is exactly 1pt in
// print, so the PDF matches the A4 artboard. Sizes live in globals.css (.cv-*).

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      variants={parent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="cv-section"
    >
      <motion.h2 variants={child} className="cv-heading">
        {title}
      </motion.h2>
      <motion.div variants={child}>{children}</motion.div>
    </motion.section>
  );
}

// title (bold) + workload, organisation | years, description
function Entries({ entries }: { entries: CVEntry[] }) {
  return (
    <ul className="cv-entries">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.years}`} className="cv-entry">
          <div>
            <p>
              <strong className="font-bold">{entry.title}</strong>
              {entry.load ? ` (${entry.load})` : null}
            </p>
            <p>{entry.org}</p>
          </div>
          <div>
            <p>{entry.years}</p>
            <p>{entry.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const contact = [
  { label: "Email", value: cv.email, href: `mailto:${cv.email}` },
  { label: "Based in", value: cv.location },
];

export default function CVPage() {
  return (
    <main className="cv">
      <Nav />

      <motion.div
        variants={parent}
        initial="hidden"
        animate="show"
        className="pt-[calc(var(--space-section)_+_env(safe-area-inset-top))]"
      >
        {/* back + print — same bracket links as the project pages; back sits
            right on phones (like the project pages), left from md up */}
        <motion.div
          variants={child}
          className="no-print gutter-x text-body flex flex-row-reverse md:flex-row justify-between items-baseline"
        >
          <Link href="/#about" className="font-mono lowercase link-underline">
            [ back ]
          </Link>
          <PrintButton />
        </motion.div>

        <article className="cv-sheet mt-8 md:mt-[3.3vw]">
          <header className="cv-header">
            <motion.h1 variants={child} className="cv-name">
              {cv.name}
            </motion.h1>

            <motion.dl variants={child} className="cv-contact">
              {contact.map((row) => (
                <div key={row.label} className="cv-contact-row">
                  <dt>{row.label}</dt>
                  <dd>
                    {row.href ? (
                      <a href={row.href} className="link-underline">
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </motion.dl>

            {/* portrait over the end of the name, running to the page edge */}
            <motion.div variants={child} className="cv-portrait">
              <Image
                src={portrait}
                alt="Portrait of Andri Vogt"
                fill
                priority
                sizes="(min-width: 768px) 360px, 30vw"
                className="object-cover object-[81%_50%] grayscale"
              />
            </motion.div>
          </header>

          <div className="cv-content">
            <Section title="About">
              <p>{cv.about}</p>
            </Section>

            <Section title="Experience">
              <Entries entries={cv.experience} />
            </Section>

            <Section title="Skills">
              <div className="cv-skills">
                {cv.skills.map((group, i) => (
                  <ul key={i}>
                    {group.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </Section>

            <Section title="Education">
              <Entries entries={cv.education} />
            </Section>
          </div>
        </article>
      </motion.div>
    </main>
  );
}
