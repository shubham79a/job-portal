import React, { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { ArrowLeft, BriefcaseBusiness, Loader2 } from "lucide-react";
import PageContainer from "../shared/PageContainer";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";

const jobTypes = ["Full Time", "Part Time", "Internship", "Contract", "Remote"];

const PostJob = () => {
  useGetAllCompanies();

  const { companies } = useSelector((store) => store.company);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    experience: "",
    jobType: "",
    position: "1",
    companyId: "",
  });

  useEffect(() => {
    if (companies?.length === 1 && !input.companyId) {
      setInput((prev) => ({ ...prev, companyId: companies[0]._id }));
    }
  }, [companies, input.companyId]);

  const selectCompanyHandler = (companyId) => {
    setInput((prev) => ({ ...prev, companyId }));
  };

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const postNewJob = async (e) => {
    e.preventDefault();

    if (!input.companyId) {
      toast.error("Please select a company.");
      return;
    }
    if (!input.jobType) {
      toast.error("Please select a job type.");
      return;
    }
    if (Number(input.position) < 1) {
      toast.error("Number of positions must be at least 1.");
      return;
    }
    if (Number(input.salary) <= 0) {
      toast.error("Please enter a valid salary in LPA.");
      return;
    }
    if (Number(input.experience) < 0 || input.experience === "") {
      toast.error("Please enter valid years of experience (0 or more).");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        ...input,
        title: input.title.trim(),
        description: input.description.trim(),
        requirements: input.requirements.trim(),
        location: input.location.trim(),
        salary: Number(input.salary),
        experience: Number(input.experience),
        position: Number(input.position),
      };

      const response = await axios.post(`${JOB_API_END_POINT}/post`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer className="py-8 sm:py-10 max-w-2xl">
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

      <form
        onSubmit={postNewJob}
        className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs"
      >
        <div className="mb-6 flex items-start gap-3.5 pb-5 border-b border-border">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
            <BriefcaseBusiness className="size-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Post a New Job</h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Fill out the role details to publish a new opening for candidates.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="job-title">Job Title</Label>
            <Input
              id="job-title"
              type="text"
              name="title"
              value={input.title}
              placeholder="e.g. Senior React Developer"
              onChange={changeEventHandler}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="job-location">Location</Label>
            <Input
              id="job-location"
              type="text"
              name="location"
              value={input.location}
              placeholder="e.g. Bengaluru, Remote"
              onChange={changeEventHandler}
              required
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="job-description">Description</Label>
            <textarea
              id="job-description"
              name="description"
              rows={3}
              placeholder="Describe the responsibilities, team, and day-to-day work..."
              value={input.description}
              onChange={changeEventHandler}
              required
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="job-requirements">Requirements</Label>
            <Input
              id="job-requirements"
              type="text"
              name="requirements"
              value={input.requirements}
              onChange={changeEventHandler}
              placeholder="Comma separated (e.g. React, TypeScript, Node.js)"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="job-salary">Salary (LPA)</Label>
            <Input
              id="job-salary"
              type="number"
              min="1"
              step="0.5"
              name="salary"
              value={input.salary}
              placeholder="e.g. 12"
              onChange={changeEventHandler}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label>Job Type</Label>
            <Select
              value={input.jobType}
              onValueChange={(value) => setInput((prev) => ({ ...prev, jobType: value }))}
            >
              <SelectTrigger className="w-full cursor-pointer">
                <SelectValue placeholder="Select job type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {jobTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="job-experience">Experience Level (yrs)</Label>
            <Input
              id="job-experience"
              type="number"
              min="0"
              name="experience"
              placeholder="e.g. 2"
              value={input.experience}
              onChange={changeEventHandler}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="job-position">No. of Positions</Label>
            <Input
              id="job-position"
              type="number"
              min="1"
              name="position"
              placeholder="e.g. 3"
              value={input.position}
              onChange={changeEventHandler}
              required
            />
          </div>

          {companies?.length > 0 && (
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Company</Label>
              <Select value={input.companyId} onValueChange={selectCompanyHandler}>
                <SelectTrigger className="w-full cursor-pointer">
                  <SelectValue placeholder="Select a Company" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {companies.map((company) => (
                      <SelectItem key={company._id} value={company._id}>
                        {company.companyName}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading || !companies || companies.length === 0}
          className="mt-6 w-full bg-primary hover:bg-[#5b30a6] cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Publishing...
            </>
          ) : (
            "Post New Job"
          )}
        </Button>

        {(!companies || companies.length === 0) && (
          <p className="mt-4 text-center text-sm font-medium text-destructive">
            *Please{" "}
            <button
              type="button"
              onClick={() => navigate("/admin/companies/create")}
              className="underline hover:text-primary cursor-pointer"
            >
              register a company first
            </button>{" "}
            before posting a job.
          </p>
        )}
      </form>
    </PageContainer>
  );
};

export default PostJob;
