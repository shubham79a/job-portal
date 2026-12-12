import React, { useMemo } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { ExternalLink, Eye, Loader2, MoreHorizontal, Users } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const AdminJobsTable = ({ loading = false }) => {
  const { allAdminJobs, searchJobByText } = useSelector((store) => store.job);
  const navigate = useNavigate();

  const filterJobs = useMemo(() => {
    const list = allAdminJobs || [];
    if (!searchJobByText) return list;
    const q = searchJobByText.toLowerCase();
    return list.filter(
      (job) =>
        job?.company?.companyName?.toLowerCase().includes(q) ||
        job?.title?.toLowerCase().includes(q) ||
        job?.location?.toLowerCase().includes(q)
    );
  }, [allAdminJobs, searchJobByText]);

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
      <Table>
        <TableCaption className="pb-3">
          {filterJobs.length} posted {filterJobs.length === 1 ? "job" : "jobs"}
        </TableCaption>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead>Company</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Salary</TableHead>
            <TableHead>Applicants</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && filterJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Loading posted jobs...
                </span>
              </TableCell>
            </TableRow>
          ) : filterJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                No posted jobs found. Click &ldquo;Post New Job&rdquo; to publish your first opening.
              </TableCell>
            </TableRow>
          ) : (
            filterJobs.map((job) => (
              <TableRow key={job._id}>
                <TableCell className="font-semibold text-foreground">
                  {job?.company?.companyName || "—"}
                </TableCell>
                <TableCell className="font-medium">{job?.title || "—"}</TableCell>
                <TableCell className="text-muted-foreground">{job?.location || "—"}</TableCell>
                <TableCell>
                  {job?.salary !== undefined ? (
                    <Badge variant="secondary" className="font-semibold">
                      {job.salary} LPA
                    </Badge>
                  ) : (
                    "—"
                  )}
                </TableCell>
                <TableCell>
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline cursor-pointer"
                  >
                    <Users className="size-3.5" />
                    <span>{job?.applications?.length ?? 0}</span>
                  </button>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {job?.createdAt?.split("T")[0] || "—"}
                </TableCell>
                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Actions for ${job?.title || "job"}`}
                        className="cursor-pointer"
                      >
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-44 p-1.5 flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-sm hover:bg-muted cursor-pointer"
                      >
                        <Eye className="size-4 text-muted-foreground" />
                        <span>View Applicants</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/description/${job._id}`)}
                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-sm hover:bg-muted cursor-pointer"
                      >
                        <ExternalLink className="size-4 text-muted-foreground" />
                        <span>View Job Post</span>
                      </button>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
