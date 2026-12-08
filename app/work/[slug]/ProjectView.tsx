"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import type { Project } from "@/data/projects";
import Nav from "../../components/Nav";
import { useLineReveal, lineMask } from "../../components/motion";

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const child: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ProjectView({ project }: { project: Project }) {
  const line = useLineReveal();

  const details = [
    { label: "year", value: String(project.year) },
    { label: "category", value: project.category },
    { label: "status", value: "shipped" },
  ];

  return (
    <main>
      <Nav />

      <motion.section
        variants={parent}
        initial="hidden"
        animate="show"
        className="pt-[calc(var(--space-section)_+_env(safe-area-inset-top))]"
      >
        {/* back to the project list — same link style as [ full cv ];
            right-aligned on mobile, on the left gutter from md up */}
        <motion.div variants={child} className="gutter-x text-body text-right md:text-left">
          <Link href="/#work" className="font-mono lowercase link-underline">
            [ back ]
          </Link>
        </motion.div>

        {/* title — section-headline scale, on the gutter like ABOUT ME */}
        <h1 className="text-headline gutter-x mt-8 md:mt-[3.3vw]">
          <span className={lineMask}>
            <motion.span custom={0} variants={line} className="block">
              {project.title}
            </motion.span>
          </span>
        </h1>

        {/* copy on col 1, justified like the about text; details as label | value
            rows on cols 3–4, where the project rows sit on the home page.
            Mobile: details first, full width, then the copy in the left column */}
        <div className="grid-swiss gutter-x items-start mt-8 md:mt-[3.3vw]">
          <motion.p
            variants={child}
            className="order-2 md:order-none mt-12 md:mt-0 text-body text-justify hyphens-auto md:hyphens-manual"
          >
            {project.longDescription}
          </motion.p>

          <ul className="order-1 md:order-none col-span-2 md:col-start-3 flex flex-col gap-y-5 md:gap-y-6 text-body">
            {details.map((row) => (
              <motion.li key={row.label} variants={child} className="label-row">
                <span>{row.label}</span>
                <span>{row.value}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.section>

      <footer className="gutter-x mt-[var(--space-section)] pb-[max(var(--gutter),env(safe-area-inset-bottom))] text-mono-label">
        &copy; 2026 all rights reserved
      </footer>
    </main>
  );
}
