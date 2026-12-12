import React, { useState } from "react";
import { Button } from "./ui/button";
import { Bookmark, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import JobBadges from "./shared/JobBadges";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const daysAgoFunction = (mongodbTime) => {
  if (!mongodbTime) return 0;
  const createdAt = new Date(mongodbTime);
  const currentDate = new Date();
  const differenceInTime = currentDate.getTime() - createdAt.getTime();
  return Math.max(0, Math.floor(differenceInTime / (1000 * 3600 * 24)));
};

const Job = ({ job }) => {
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const [saved, setSaved] = useState(false);

  const daysAgo = daysAgoFunction(job?.createdAt);
  const companyName = job?.company?.companyName || "Company";
  const isSaved = Boolean(user && saved);

  const toggleSave = () => {
    if (!user) {
      toast.error("Please login to save jobs");
      navigate("/login");
      return;
    }
    setSaved((prev) => {
      const next = !prev;
      toast.success(next ? "Job saved for later" : "Removed from saved jobs");
      return next;
    });
  };

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {daysAgo === 0 ? "Posted today" : `${daysAgo}d ago`}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleSave}
            aria-label={isSaved ? "Unsave job" : "Save job"}
            className={cn(
              "size-8 rounded-full cursor-pointer",
              isSaved ? "text-primary bg-accent" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Bookmark className={cn("size-4", isSaved && "fill-current")} />
          </Button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <Avatar className="size-11 rounded-lg border border-border shrink-0">
            <AvatarImage src={job?.company?.logo} alt={companyName} className="object-cover" />
            <AvatarFallback className="rounded-lg bg-secondary text-primary font-semibold text-sm">
              {companyName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="font-semibold text-base text-foreground truncate">{companyName}</h3>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3 shrink-0" />
              <span className="truncate">{job?.location || "India"}</span>
            </p>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="font-bold text-lg text-foreground line-clamp-1">{job?.title}</h4>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {job?.description}
          </p>
        </div>

        <JobBadges
          position={job?.position}
          jobType={job?.jobType}
          salary={job?.salary}
          className="mt-4"
        />
      </div>

      <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border/60">
        <Button
          type="button"
          className="flex-1 cursor-pointer"
          onClick={() => navigate(`/description/${job._id}`)}
          variant="outline"
        >
          Details
        </Button>
        <Button
          type="button"
          onClick={toggleSave}
          className={cn(
            "flex-1 cursor-pointer",
            isSaved
              ? "bg-secondary text-primary hover:bg-secondary/80"
              : "bg-primary hover:bg-[#5b30a6] text-primary-foreground"
          )}
        >
          {isSaved ? "Saved" : "Save For Later"}
        </Button>
      </div>
    </article>
  );
};

export default Job;
