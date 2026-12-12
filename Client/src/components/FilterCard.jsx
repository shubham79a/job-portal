import React from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { RotateCcw } from "lucide-react";

const defaultLocations = ["Delhi NCR", "Bengaluru", "Mumbai", "Hyderabad", "Remote"];
const jobTypeOptions = ["Full Time", "Part Time", "Internship", "Contract", "Remote"];
const salaryOptions = ["0-6 LPA", "6-10 LPA", "10-40 LPA", "40-100 LPA", "100+"];

const FilterCard = ({
  filters,
  onFilterChange,
  onClearAll,
  availableLocations = [],
}) => {
  const locationOptions = Array.from(
    new Set([...defaultLocations, ...availableLocations.filter(Boolean)])
  );

  const hasActiveFilter = Boolean(filters.location || filters.jobType || filters.salary);

  const sections = [
    { key: "location", label: "Location", options: locationOptions },
    { key: "jobType", label: "Job Type", options: jobTypeOptions },
    { key: "salary", label: "Salary Range", options: salaryOptions },
  ];

  return (
    <aside className="w-full rounded-xl border border-border bg-card p-5 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <h2 className="font-bold text-base text-foreground">Filter Jobs</h2>
        {hasActiveFilter && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <RotateCcw className="size-3 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="mt-4 space-y-5">
        {sections.map((section) => (
          <div key={section.key} className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {section.label}
              </h3>
              {filters[section.key] && (
                <button
                  type="button"
                  onClick={() => onFilterChange(section.key, "")}
                  className="text-[11px] font-medium text-primary hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <RadioGroup
              value={filters[section.key]}
              onValueChange={(value) => onFilterChange(section.key, value)}
              className="gap-2"
            >
              {section.options.map((item, itemIndex) => {
                const itemId = `filter-${section.key}-${itemIndex}`;
                return (
                  <div className="flex items-center gap-2.5" key={itemId}>
                    <RadioGroupItem value={item} id={itemId} className="cursor-pointer" />
                    <Label
                      htmlFor={itemId}
                      className="text-sm font-normal text-foreground cursor-pointer leading-snug"
                    >
                      {item}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default FilterCard;
