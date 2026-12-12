import React, { useMemo, useState } from "react";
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
import { Check, FileText, Loader2, MoreHorizontal, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICANT_API_END_POINT } from "@/utils/constant";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { setAllApplicants } from "@/redux/applicationSlice";
import { cn } from "@/lib/utils";

const shortListingStatus = ["Accepted", "Rejected"];

const statusStyleMap = {
  rejected: "bg-red-50 text-red-700 border-red-200/70",
  pending: "bg-amber-50 text-amber-700 border-amber-200/70",
  accepted: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
};

const JobApplicantsTable = ({ loading = false, searchText = "", statusFilter = "all" }) => {
  const dispatch = useDispatch();
  const { allApplicants } = useSelector((store) => store.application);
  const [openPopoverId, setOpenPopoverId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const filteredApplications = useMemo(() => {
    const list = allApplicants?.applications || [];
    const q = searchText.trim().toLowerCase();

    return list.filter((item) => {
      const status = item?.status?.toLowerCase() || "pending";
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (!q) return true;
      return (
        item?.applicant?.fullname?.toLowerCase().includes(q) ||
        item?.applicant?.email?.toLowerCase().includes(q)
      );
    });
  }, [allApplicants, searchText, statusFilter]);

  const statusHandler = async (status, id) => {
    try {
      setUpdatingId(id);
      const response = await axios.post(
        `${APPLICANT_API_END_POINT}/status/${id}/update`,
        { status },
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        const list = allApplicants?.applications || [];
        const updatedApplications = list.map((item) =>
          item._id === id ? { ...item, status: status.toLowerCase() } : item
        );
        dispatch(setAllApplicants({ ...allApplicants, applications: updatedApplications }));
        toast.success(response.data.message);
        setOpenPopoverId(null);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
      <Table>
        <TableCaption className="pb-3">
          {loading
            ? "Loading applicants..."
            : `Showing ${filteredApplications.length} ${
                filteredApplications.length === 1 ? "applicant" : "applicants"
              }`}
        </TableCaption>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead>Full Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Loading applicants...
                </span>
              </TableCell>
            </TableRow>
          ) : filteredApplications.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                No applicants match the current view.
              </TableCell>
            </TableRow>
          ) : (
            filteredApplications.map((item) => {
              const statusKey = item?.status?.toLowerCase() || "pending";
              const isUpdating = updatingId === item._id;

              return (
                <TableRow key={item._id}>
                  <TableCell className="font-medium text-foreground">
                    {item?.applicant?.fullname || "—"}
                  </TableCell>
                  <TableCell>{item?.applicant?.email || "—"}</TableCell>
                  <TableCell>{item?.applicant?.phoneNumber || "—"}</TableCell>
                  <TableCell>
                    {item?.applicant?.profile?.resume ? (
                      <a
                        className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline cursor-pointer max-w-[180px]"
                        href={item.applicant.profile.resume}
                        target="_blank"
                        rel="noreferrer"
                        title={item.applicant?.profile?.resumeOriginalName || "View Resume"}
                      >
                        <FileText className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {item.applicant?.profile?.resumeOriginalName || "Resume"}
                        </span>
                      </a>
                    ) : (
                      <span className="text-muted-foreground">NA</span>
                    )}
                  </TableCell>
                  <TableCell>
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
                  <TableCell className="text-muted-foreground">
                    {item?.createdAt?.split("T")[0] || "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Popover
                      open={openPopoverId === item._id}
                      onOpenChange={(open) => setOpenPopoverId(open ? item._id : null)}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          disabled={isUpdating}
                          aria-label={`Update status for ${item?.applicant?.fullname || "applicant"}`}
                          className="cursor-pointer"
                        >
                          {isUpdating ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : (
                            <MoreHorizontal className="size-4" />
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="end" className="w-36 p-1.5 flex flex-col gap-1">
                        {shortListingStatus.map((status) => (
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() => statusHandler(status, item._id)}
                            key={status}
                            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-sm hover:bg-muted cursor-pointer disabled:opacity-50 ${
                              status === "Accepted" ? "text-emerald-600" : "text-destructive"
                            }`}
                          >
                            {status === "Accepted" ? (
                              <Check className="size-4" />
                            ) : (
                              <X className="size-4" />
                            )}
                            <span>{status}</span>
                          </button>
                        ))}
                      </PopoverContent>
                    </Popover>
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

export default JobApplicantsTable;
