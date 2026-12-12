import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ArrowLeft, Building2, ImagePlus, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import useGetCompanyById from "@/hooks/useGetCompanyById";
import PageContainer from "../shared/PageContainer";

const CompanySetup = () => {
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const navigate = useNavigate();

  const params = useParams();
  const companyId = params.id;

  useGetCompanyById(companyId);

  const { singleCompany } = useSelector((store) => store.company);

  const [input, setInput] = useState({
    companyName: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file: file || null });
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!input.companyName.trim()) {
      toast.error("Company name is required.");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("companyName", input.companyName.trim());
      formData.append("description", input.description.trim());
      formData.append("website", input.website.trim());
      formData.append("location", input.location.trim());
      if (input.file instanceof File) {
        formData.append("file", input.file);
      }

      const response = await axios.post(`${COMPANY_API_END_POINT}/update/${companyId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to update company");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInput({
      companyName: singleCompany?.companyName || "",
      description: singleCompany?.description || "",
      website: singleCompany?.website || "",
      location: singleCompany?.location || "",
      file: null,
    });
    setPreviewUrl("");
  }, [singleCompany, companyId]);

  const displayedLogo = previewUrl || singleCompany?.logo || "";

  return (
    <PageContainer className="py-8 sm:py-10 max-w-2xl">
      <Button
        onClick={() => navigate("/admin/companies")}
        type="button"
        variant="ghost"
        size="sm"
        className="mb-4 -ml-2 text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-4 mr-1.5" />
        <span>Back to Companies</span>
      </Button>

      <form
        onSubmit={submitHandler}
        className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs"
      >
        <div className="mb-6 flex items-center gap-4 pb-5 border-b border-border">
          <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary text-primary">
            {displayedLogo ? (
              <img src={displayedLogo} alt={input.companyName || "Company logo"} className="size-full object-cover" />
            ) : (
              <Building2 className="size-6" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Company Setup</h1>
            <p className="text-sm text-muted-foreground">
              Complete your organization profile so candidates recognize your brand.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="setup-name">Company Name</Label>
            <Input
              id="setup-name"
              type="text"
              name="companyName"
              value={input.companyName}
              onChange={changeEventHandler}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="setup-location">Location</Label>
            <Input
              id="setup-location"
              type="text"
              name="location"
              placeholder="e.g. Bengaluru, India"
              value={input.location}
              onChange={changeEventHandler}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="setup-website">Website</Label>
            <Input
              id="setup-website"
              type="text"
              name="website"
              placeholder="https://example.com"
              value={input.website}
              onChange={changeEventHandler}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="setup-description">Description</Label>
            <textarea
              id="setup-description"
              name="description"
              rows={3}
              placeholder="What does your company build or specialize in?"
              value={input.description}
              onChange={changeEventHandler}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="setup-logo">Company Logo</Label>
            <label
              htmlFor="setup-logo"
              className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/25 px-4 py-3 text-sm hover:border-primary/40 hover:bg-muted/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary shrink-0">
                  <ImagePlus className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {input.file?.name || "Choose a company logo"}
                  </p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, SVG or WEBP</p>
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
                Browse
              </span>
              <input
                id="setup-logo"
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/companies")}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="px-6 bg-primary hover:bg-[#5b30a6] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </div>
      </form>
    </PageContainer>
  );
};

export default CompanySetup;
