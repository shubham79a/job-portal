import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const statusStyleMap = {
  rejected: "bg-red-50 text-red-700 border-red-200/70",
  pending: "bg-amber-50 text-amber-700 border-amber-200/70",
  accepted: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
};

const AppliedJobTable = ({ loading = false }) => {
  const { allAppliedJobs } = useSelector((store) => store.job);
  const applications = allAppliedJobs || [];

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableCaption className="pb-3">
          {loading
            ? "Loading your applications..."
            : `${applications.length} ${applications.length === 1 ? "application" : "applications"} submitted`}
        </TableCaption>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && applications.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Loading applied jobs...
                </span>
              </TableCell>
            </TableRow>
          ) : applications.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                You haven&apos;t applied to any jobs yet.{" "}
                <Link to="/jobs" className="font-medium text-primary hover:underline">
                  Explore openings
                </Link>
              </TableCell>
            </TableRow>
          ) : (
            applications.map((item) => {
              const statusKey = item?.status?.toLowerCase() || "pending";
              const jobId = item?.job?._id;
              return (
                <TableRow key={item._id}>
                  <TableCell className="text-muted-foreground">
                    {item?.createdAt?.split("T")[0] || "—"}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {jobId ? (
                      <Link to={`/description/${jobId}`} className="hover:text-primary hover:underline">
                        {item?.job?.title || "—"}
                      </Link>
                    ) : (
                      item?.job?.title || "—"
                    )}
                  </TableCell>
                  <TableCell>{item?.job?.company?.companyName || "—"}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-semibold",
                        statusStyleMap[statusKey] || "bg-muted text-foreground"
                      )}
                    >
                      {(item?.status || "pending").toUpperCase()}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
