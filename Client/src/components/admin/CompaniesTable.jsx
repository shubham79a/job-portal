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
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, ExternalLink, Loader2, MapPin, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

const CompaniesTable = ({ loading = false }) => {
  const { companies, searchCompanyByText } = useSelector((store) => store.company);
  const navigate = useNavigate();

  const filterCompany = useMemo(() => {
    const list = companies || [];
    if (!searchCompanyByText) return list;
    return list.filter((company) =>
      company?.companyName?.toLowerCase().includes(searchCompanyByText.toLowerCase())
    );
  }, [companies, searchCompanyByText]);

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
      <Table>
        <TableCaption className="pb-3">
          {filterCompany.length} registered {filterCompany.length === 1 ? "company" : "companies"}
        </TableCaption>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead>Logo</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Website</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && filterCompany.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Loading companies...
                </span>
              </TableCell>
            </TableRow>
          ) : filterCompany.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                No companies found. Click &ldquo;New Company&rdquo; to register your first organization.
              </TableCell>
            </TableRow>
          ) : (
            filterCompany.map((company) => {
              const name = company?.companyName || "Company";
              return (
                <TableRow key={company._id}>
                  <TableCell>
                    <Avatar className="size-9 rounded-lg border border-border">
                      <AvatarImage src={company?.logo} alt={name} className="object-cover" />
                      <AvatarFallback className="rounded-lg bg-secondary text-primary font-semibold text-xs">
                        {name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell className="font-semibold text-foreground">{name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {company?.location ? (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5 shrink-0" />
                        {company.location}
                      </span>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                  <TableCell>
                    {company?.website ? (
                      <a
                        href={
                          company.website.startsWith("http")
                            ? company.website
                            : `https://${company.website}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        <span>Visit</span>
                        <ExternalLink className="size-3" />
                      </a>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {company?.createdAt?.split("T")[0] || "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label={`Actions for ${name}`}
                          className="cursor-pointer"
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="end" className="w-40 p-1.5">
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/companies/${company._id}`)}
                          className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-sm hover:bg-muted cursor-pointer"
                        >
                          <Edit2 className="size-4 text-muted-foreground" />
                          <span>Edit Details</span>
                        </button>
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

export default CompaniesTable;
