import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { setSingleCompany } from "@/redux/companySlice";
import axios from "axios";
import PageContainer from "../shared/PageContainer";
import { ArrowLeft, Building2, Loader2 } from "lucide-react";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  const registerNewCompany = async (e) => {
    e.preventDefault();
    const trimmedName = companyName.trim();
    if (!trimmedName) {
      toast.error("Please enter a company name.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        { companyName: trimmedName },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        dispatch(setSingleCompany(response.data.company));
        const companyId = response?.data?.company?._id;
        toast.success(response.data.message);
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to register company");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer className="py-10 sm:py-14 max-w-xl">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => navigate("/admin/companies")}
        className="mb-4 -ml-2 text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-4 mr-1.5" />
        Back to Companies
      </Button>

      <form
        onSubmit={registerNewCompany}
        className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs"
      >
        <div className="mb-6 flex items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
            <Building2 className="size-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Register New Company
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Give your organization a name to get started. You can add logo and details next.
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company-name">Company Name</Label>
          <Input
            id="company-name"
            type="text"
            placeholder="e.g. Lenovo, Microsoft, Acme Corp"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => navigate("/admin/companies")}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || !companyName.trim()}
            className="bg-primary hover:bg-[#5b30a6] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Continue"
            )}
          </Button>
        </div>
      </form>
    </PageContainer>
  );
};

export default CompanyCreate;
