import React from "react";
import { motion as Motion } from "framer-motion";
import { CheckCircle2, FileCheck2, Search, UserPlus } from "lucide-react";
import PageContainer from "./shared/PageContainer";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Add your skills, headline, and PDF resume once so recruiters can review your background immediately.",
  },
  {
    step: "02",
    icon: Search,
    title: "Discover Matching Roles",
    description:
      "Filter openings by location, role category, and salary range to focus on opportunities that fit.",
  },
  {
    step: "03",
    icon: FileCheck2,
    title: "Apply & Track Status",
    description:
      "Submit applications in one click and follow real-time status updates right from your profile.",
  },
];

const highlights = [
  "Verified company profiles",
  "Transparent LPA salary ranges",
  "Direct recruiter shortlisting",
];

function HowItWorks() {
  return (
    <Motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="py-12 sm:py-16"
    >
      <PageContainer>
        <div className="mx-auto max-w-2xl text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Get Hired in <span className="text-primary">Three Simple Steps</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground">
            Everything you need to go from searching to interviewing without the clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-muted-foreground/70">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-xl border border-border/80 bg-card px-6 py-4">
          {highlights.map((text) => (
            <div key={text} className="flex items-center gap-2 text-sm font-medium text-foreground">
              <CheckCircle2 className="size-4 text-primary shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </PageContainer>
    </Motion.section>
  );
}

export default HowItWorks;
