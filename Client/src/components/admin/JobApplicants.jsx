import React, { useEffect, useMemo, useState } from "react";
import JobApplicantsTable from "./JobApplicantsTable";
import axios from "axios";
import { APPLICANT_API_END_POINT } from "@/utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";
import PageContainer from "../shared/PageContainer";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ArrowLeft, Search } from "lucide-react";

const JobApplicants = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const params = useParams();
  const jobId = params.id;

  const { allApplicants } = useSelector((store) => store.application);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    let isMounted = true;

    const fetchAllApplicants = async () => {
      try {
        setLoading(true);
        dispatch(setAllApplicants(null));
        const response = await axios.get(`${APPLICANT_API_END_POINT}/${jobId}/applicants`, {
          withCredentials: true,
        });

        if (isMounted && response.data.success) {
          dispatch(setAllApplicants(response.data.job));
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAllApplicants();

    return () => {
      isMounted = false;
    };
  }, [jobId, dispatch]);

  const counts = useMemo(() => {
    const applications = allApplicants?.applications || [];
    return applications.reduce(
      (acc, item) => {
        const status = item?.status?.toLowerCase() || "pending";
        acc.all += 1;
        if (status === "accepted") acc.accepted += 1;
        else if (status === "rejected") acc.rejected += 1;
        else acc.pending += 1;
        return acc;
      },
      { all: 0, pending: 0, accepted: 0, rejected: 0 }
    );
  }, [allApplicants]);

  return (
    <PageContainer className="py-8 sm:py-10">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => navigate("/admin/jobs")}
        className="mb-4 -ml-2 text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-4 mr-1.5" />
        Back to Jobs
      </Button>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {allApplicants?.title ? `${allApplicants.title} — Applicants` : "Applicants"} ({counts.all})
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review candidate resumes and update application status.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search name or email..."
            className="pl-9 bg-card"
          />
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {[
          { key: "all", label: `All (${counts.all})` },
          { key: "pending", label: `Pending (${counts.pending})` },
          { key: "accepted", label: `Accepted (${counts.accepted})` },
          { key: "rejected", label: `Rejected (${counts.rejected})` },
        ].map((tab) => (
          <Button
            key={tab.key}
            type="button"
            size="sm"
            variant={statusFilter === tab.key ? "default" : "outline"}
            onClick={() => setStatusFilter(tab.key)}
            className="cursor-pointer rounded-full"
          >
            {tab.label}
          </Button>
        ))}
      </div>

      <JobApplicantsTable
        loading={loading}
        searchText={searchText}
        statusFilter={statusFilter}
      />
    </PageContainer>
  );
};

export default JobApplicants;
