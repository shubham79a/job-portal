import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion as Motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import LatestJobCards from "./LatestJobCards";
import PageContainer from "./shared/PageContainer";
import { Button } from "./ui/button";

function FeaturedJobs() {
  const { allJobs } = useSelector((state) => state.job);

  const topPayingJobs = useMemo(() => {
    const jobs = [...(allJobs || [])];
    if (jobs.length === 0) return [];
    const firstSlabIds = new Set(jobs.slice(0, 6).map((j) => j._id));
    const remaining = jobs.filter((j) => !firstSlabIds.has(j._id));
    const pool = remaining.length >= 3 ? remaining : jobs;
    return pool.sort((a, b) => Number(b?.salary || 0) - Number(a?.salary || 0)).slice(0, 3);
  }, [allJobs]);

  if (topPayingJobs.length === 0) return null;

  return (
    <Motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="border-y border-border/70 bg-muted/35 py-10 sm:py-14"
    >
      <PageContainer>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground mb-2">
              <TrendingUp className="size-3.5" />
              High Compensation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              <span className="text-primary">Featured &amp; Top-Paying</span> Roles
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Standout packages from fast-growing companies actively hiring now.
            </p>
          </div>
          <Button variant="ghost" asChild className="w-fit text-primary hover:text-primary">
            <Link to="/browse" className="inline-flex items-center gap-1.5">
              <span>Explore all roles</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topPayingJobs.map((job) => (
            <LatestJobCards key={job._id} job={job} />
          ))}
        </div>
      </PageContainer>
    </Motion.section>
  );
}

export default FeaturedJobs;
