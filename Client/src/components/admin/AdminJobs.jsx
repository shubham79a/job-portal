import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";
import PageContainer from "../shared/PageContainer";
import { Plus, Search } from "lucide-react";

const AdminJobs = () => {
  const { loading } = useGetAllAdminJobs();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [input, setInput] = useState("");

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input, dispatch]);

  return (
    <PageContainer className="py-8 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Posted Jobs</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track open roles and review candidate applications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              className="pl-9 bg-card"
              placeholder="Filter by company, role..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <Button
            type="button"
            className="bg-primary hover:bg-[#5b30a6] shrink-0 cursor-pointer"
            onClick={() => navigate("/admin/jobs/create")}
          >
            <Plus className="size-4 mr-1.5" />
            Post New Job
          </Button>
        </div>
      </div>

      <AdminJobsTable loading={loading} />
    </PageContainer>
  );
};

export default AdminJobs;
