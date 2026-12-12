import React, { useEffect, useMemo } from "react";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { motion as Motion } from "framer-motion";
import PageContainer from "./shared/PageContainer";
import EmptyState from "./shared/EmptyState";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { BriefcaseBusiness, Loader2, Search, X } from "lucide-react";

const jobMatchesKeyword = (job, query) => {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const requirementsMatch = Array.isArray(job?.requirements)
    ? job.requirements.some((req) => req?.toLowerCase().includes(q))
    : typeof job?.requirements === "string" && job.requirements.toLowerCase().includes(q);

  return (
    job?.title?.toLowerCase().includes(q) ||
    job?.description?.toLowerCase().includes(q) ||
    job?.location?.toLowerCase().includes(q) ||
    job?.jobType?.toLowerCase().includes(q) ||
    job?.company?.companyName?.toLowerCase().includes(q) ||
    requirementsMatch
  );
};

const Browse = () => {
  const { loading } = useGetAllJobs();
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const dispatch = useDispatch();

  const displayedJobs = useMemo(() => {
    return (allJobs || []).filter((job) => jobMatchesKeyword(job, searchedQuery));
  }, [allJobs, searchedQuery]);

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  return (
    <PageContainer className="py-8 sm:py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Search Results ({displayedJobs.length})
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {searchedQuery
              ? `Showing opportunities matching "${searchedQuery}"`
              : "Browse all open positions currently hiring"}
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            type="text"
            value={searchedQuery}
            onChange={(e) => dispatch(setSearchedQuery(e.target.value))}
            placeholder="Title, skill, company, city..."
            className="pl-9 pr-8 bg-card"
          />
          {searchedQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => dispatch(setSearchedQuery(""))}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {loading && (!allJobs || allJobs.length === 0) ? (
        <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
          <Loader2 className="size-5 animate-spin text-primary" />
          <span className="text-sm font-medium">Loading jobs...</span>
        </div>
      ) : displayedJobs.length === 0 ? (
        <EmptyState
          icon={BriefcaseBusiness}
          title="No jobs found"
          description="No openings matched your search query. Try another keyword or view all jobs."
          action={
            searchedQuery && (
              <Button
                type="button"
                variant="outline"
                onClick={() => dispatch(setSearchedQuery(""))}
                className="cursor-pointer"
              >
                Show All Jobs
              </Button>
            )
          }
        />
      ) : (
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {displayedJobs.map((job) => (
            <Job key={job._id} job={job} />
          ))}
        </Motion.div>
      )}
    </PageContainer>
  );
};

export default Browse;
