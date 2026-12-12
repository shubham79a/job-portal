import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import JobBadges from "./shared/JobBadges";

function LatestJobCards({ job }) {
  const navigate = useNavigate();
  const companyName = job?.company?.companyName || "Company";

  return (
    <article
      onClick={() => navigate(`/description/${job._id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate(`/description/${job._id}`);
        }
      }}
      className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div>
        <div className="flex items-center gap-3">
          <Avatar className="size-10 rounded-lg border border-border">
            <AvatarImage src={job?.company?.logo} alt={companyName} className="object-cover" />
            <AvatarFallback className="rounded-lg bg-secondary text-primary font-semibold text-xs">
              {companyName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm text-foreground truncate">{companyName}</h3>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3 shrink-0" />
              <span className="truncate">{job?.location || "India"}</span>
            </p>
          </div>
        </div>

        <h4 className="mt-4 font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {job?.title}
        </h4>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {job?.description}
        </p>
      </div>

      <JobBadges
        position={job?.position}
        jobType={job?.jobType}
        salary={job?.salary}
        className="mt-4 pt-3 border-t border-border/60"
      />
    </article>
  );
}

export default LatestJobCards;
