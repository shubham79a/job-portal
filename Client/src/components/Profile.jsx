import React, { useEffect, useMemo, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, FileText, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
import { motion as Motion } from "framer-motion";
import PageContainer from "./shared/PageContainer";

const DEFAULT_AVATAR = "https://github.com/shadcn.png";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

function Profile() {
  const navigate = useNavigate();
  const { loading } = useGetAppliedJobs();

  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const { allAppliedJobs } = useSelector((store) => store.job);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role === "recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  const skills = useMemo(
    () => (user?.profile?.skills || []).map((s) => s?.trim()).filter(Boolean),
    [user?.profile?.skills]
  );

  const summary = useMemo(() => {
    const apps = allAppliedJobs || [];
    return apps.reduce(
      (acc, item) => {
        const status = item?.status?.toLowerCase() || "pending";
        acc.total += 1;
        if (status === "accepted") acc.accepted += 1;
        else if (status === "rejected") acc.rejected += 1;
        else acc.pending += 1;
        return acc;
      },
      { total: 0, pending: 0, accepted: 0, rejected: 0 }
    );
  }, [allAppliedJobs]);

  if (!user || user.role === "recruiter") {
    return null;
  }

  return (
    <PageContainer className="py-8 sm:py-10 max-w-5xl space-y-8">
      <Motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <Avatar className="size-16 sm:size-20 border border-border shrink-0">
              <AvatarImage
                src={user?.profile?.profilePhoto || DEFAULT_AVATAR}
                alt={user?.fullname || "Profile"}
              />
              <AvatarFallback className="bg-secondary text-primary font-bold text-lg">
                {getInitials(user?.fullname)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-foreground truncate">
                  {user?.fullname}
                </h1>
                <Badge variant="secondary" className="capitalize font-medium">
                  {user?.role}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {user?.profile?.bio || "Add a short bio to stand out to recruiters."}
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => setOpen(true)}
            variant="outline"
            className="w-fit gap-2 cursor-pointer"
          >
            <Pen className="size-4" />
            <span>Edit Profile</span>
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-border">
          <div className="flex items-center gap-3 text-sm text-foreground">
            <Mail className="size-4 text-muted-foreground shrink-0" />
            <span className="truncate">{user?.email || "NA"}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-foreground">
            <Contact className="size-4 text-muted-foreground shrink-0" />
            <span>{user?.phoneNumber || "NA"}</span>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <h2 className="text-sm font-semibold text-foreground">Skills</h2>
          <div className="flex flex-wrap items-center gap-2">
            {skills.length > 0 ? (
              skills.map((item, index) => (
                <Badge
                  key={`${item}-${index}`}
                  variant="secondary"
                  className="px-3 py-1 font-medium"
                >
                  {item}
                </Badge>
              ))
            ) : (
              <span className="text-sm text-muted-foreground">No skills added yet.</span>
            )}
          </div>
        </div>

        <div className="mt-6 space-y-1.5">
          <h2 className="text-sm font-semibold text-foreground">Resume</h2>
          {user?.profile?.resume ? (
            <a
              target="_blank"
              rel="noreferrer"
              href={user.profile.resume}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <FileText className="size-4" />
              <span>{user?.profile?.resumeOriginalName || "View Resume"}</span>
            </a>
          ) : (
            <span className="text-sm text-muted-foreground">No resume uploaded.</span>
          )}
        </div>
      </Motion.section>

      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">Applied Jobs</h2>
            <p className="text-sm text-muted-foreground">
              Track the status of your recent applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <Badge variant="outline">Total: {summary.total}</Badge>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200/70">
              Pending: {summary.pending}
            </Badge>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200/70">
              Accepted: {summary.accepted}
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200/70">
              Rejected: {summary.rejected}
            </Badge>
          </div>
        </div>
        <AppliedJobTable loading={loading} />
      </section>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </PageContainer>
  );
}

export default Profile;
