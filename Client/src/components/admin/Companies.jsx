import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "@/redux/companySlice";
import PageContainer from "../shared/PageContainer";
import { Plus, Search } from "lucide-react";

const Companies = () => {
  const { loading } = useGetAllCompanies();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [input, setInput] = useState("");

  useEffect(() => {
    dispatch(setSearchCompanyByText(input));
  }, [input, dispatch]);

  return (
    <PageContainer className="py-8 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Companies</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your registered organizations and brand profiles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              className="pl-9 bg-card"
              placeholder="Filter by name..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <Button
            type="button"
            className="bg-primary hover:bg-[#5b30a6] shrink-0 cursor-pointer"
            onClick={() => navigate("/admin/companies/create")}
          >
            <Plus className="size-4 mr-1.5" />
            New Company
          </Button>
        </div>
      </div>

      <CompaniesTable loading={loading} />
    </PageContainer>
  );
};

export default Companies;
