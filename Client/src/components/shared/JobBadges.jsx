import React from "react";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

const JobBadges = ({ position, jobType, salary, className }) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {position !== undefined && position !== null && (
        <Badge
          variant="ghost"
          className="bg-blue-50 text-blue-700 border border-blue-200/70 font-semibold"
        >
          {position} {Number(position) === 1 ? "Position" : "Positions"}
        </Badge>
      )}
      {jobType && (
        <Badge
          variant="ghost"
          className="bg-orange-50 text-[var(--brand-accent)] border border-orange-200/70 font-semibold"
        >
          {jobType}
        </Badge>
      )}
      {salary !== undefined && salary !== null && salary !== "" && (
        <Badge
          variant="ghost"
          className="bg-purple-50 text-primary border border-purple-200/70 font-semibold"
        >
          {salary} LPA
        </Badge>
      )}
    </div>
  );
};

export default JobBadges;
