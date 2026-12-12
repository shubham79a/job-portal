import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion as Motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import LatestJobCards from "./LatestJobCards";
import PageContainer from "./shared/PageContainer";
import EmptyState from "./shared/EmptyState";
import { Button } from "./ui/button";

function LatestJobs() {
  const { allJobs } = useSelector((state) => state.job);

  return (
    <Motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="pt-6 pb-10 sm:pt-8 sm:pb-12"
    >
      <PageContainer>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              <span className="text-primary">Latest &amp; Top</span> Job Openings
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Freshly posted roles matching top skills across engineering and design.
            </p>
          </div>
          <Button variant="ghost" asChild className="w-fit text-primary hover:text-primary">
            <Link to="/jobs" className="inline-flex items-center gap-1.5">
              <span>View all jobs</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {!allJobs || allJobs.length === 0 ? (
          <EmptyState
            icon={BriefcaseBusiness}
            title="No job openings yet"
            description="Check back soon or browse all available categories to discover new opportunities."
            action={
              <Button asChild variant="outline">
                <Link to="/browse">Browse Jobs</Link>
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {allJobs.slice(0, 6).map((job) => (
              <LatestJobCards key={job._id} job={job} />
            ))}
          </div>
        )}
      </PageContainer>
    </Motion.section>
  );
}

export default LatestJobs;
