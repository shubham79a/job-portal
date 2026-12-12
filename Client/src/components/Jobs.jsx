import React, { useEffect, useMemo, useState } from "react";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { motion as Motion } from "framer-motion";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { setSearchedQuery } from "@/redux/jobSlice";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { BriefcaseBusiness, Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import PageContainer from "./shared/PageContainer";
import EmptyState from "./shared/EmptyState";

const matchesSalaryFilter = (salary, filter) => {
  if (!filter) return true;
  const num = Number(salary);
  if (Number.isNaN(num)) return false;
  if (filter === "0-6 LPA") return num >= 0 && num < 6;
  if (filter === "6-10 LPA") return num >= 6 && num <= 10;
  if (filter === "10-40 LPA") return num > 10 && num <= 40;
  if (filter === "40-100 LPA") return num > 40 && num <= 100;
  if (filter === "100+") return num > 100;
  return true;
};

const matchesKeyword = (job, query) => {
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

function Jobs() {
  const dispatch = useDispatch();
  const { loading } = useGetAllJobs();

  const { allJobs, searchedQuery } = useSelector((state) => state.job);
  const [isFilterBoxOpen, setIsFilterBoxOpen] = useState(false);
  const [filters, setFilters] = useState({
    location: "",
    jobType: "",
    salary: "",
  });

  const availableLocations = useMemo(() => {
    return (allJobs || []).map((job) => job?.location?.trim()).filter(Boolean);
  }, [allJobs]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    setFilters({ location: "", jobType: "", salary: "" });
    dispatch(setSearchedQuery(""));
  };

  const filteredJobs = useMemo(() => {
    return (allJobs || []).filter((job) => {
      if (!matchesKeyword(job, searchedQuery)) return false;
      if (
        filters.location &&
        !job?.location?.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.jobType &&
        !job?.jobType?.toLowerCase().includes(filters.jobType.toLowerCase())
      ) {
        return false;
      }
      if (!matchesSalaryFilter(job?.salary, filters.salary)) return false;
      return true;
    });
  }, [allJobs, searchedQuery, filters]);

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  const hasAnyFilter = Boolean(
    searchedQuery || filters.location || filters.jobType || filters.salary
  );

  const activeChips = [
    searchedQuery && { key: "query", label: `"${searchedQuery}"`, clear: () => dispatch(setSearchedQuery("")) },
    filters.location && { key: "location", label: filters.location, clear: () => handleFilterChange("location", "") },
    filters.jobType && { key: "jobType", label: filters.jobType, clear: () => handleFilterChange("jobType", "") },
    filters.salary && { key: "salary", label: filters.salary, clear: () => handleFilterChange("salary", "") },
  ].filter(Boolean);

  return (
    <PageContainer className="py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Explore Jobs
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Showing {filteredJobs.length} {filteredJobs.length === 1 ? "opening" : "openings"}
          </p>
        </div>

        <div className="flex items-center gap-2">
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

          <Button
            type="button"
            variant="outline"
            onClick={() => setIsFilterBoxOpen((prev) => !prev)}
            className="md:hidden gap-2 shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="size-4" />
            Filters
          </Button>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Active filters:</span>
          {activeChips.map((chip) => (
            <Badge
              key={chip.key}
              variant="secondary"
              className="gap-1.5 pl-2.5 pr-1.5 py-1 text-xs font-medium"
            >
              <span>{chip.label}</span>
              <button
                type="button"
                aria-label={`Remove ${chip.label} filter`}
                onClick={chip.clear}
                className="rounded-full p-0.5 hover:bg-muted cursor-pointer"
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-medium text-primary hover:underline ml-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {isFilterBoxOpen && (
        <div className="mb-6 md:hidden">
          <FilterCard
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearAll={clearAllFilters}
            availableLocations={availableLocations}
          />
        </div>
      )}

      <div className="flex flex-col md:flex-row items-start gap-6">
        <div className="hidden md:block w-64 shrink-0 sticky top-24">
          <FilterCard
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearAll={clearAllFilters}
            availableLocations={availableLocations}
          />
        </div>

        <div className="flex-1 w-full">
          {loading && (!allJobs || allJobs.length === 0) ? (
            <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
              <Loader2 className="size-5 animate-spin text-primary" />
              <span className="text-sm font-medium">Loading jobs...</span>
            </div>
          ) : filteredJobs.length === 0 ? (
            <EmptyState
              icon={BriefcaseBusiness}
              title="No matching jobs found"
              description="Try clearing your active filters or searching with a broader keyword."
              action={
                hasAnyFilter && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearAllFilters}
                    className="cursor-pointer"
                  >
                    Reset All Filters
                  </Button>
                )
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredJobs.map((job) => (
                <Motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Job job={job} />
                </Motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}

export default Jobs;
