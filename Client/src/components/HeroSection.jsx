import React, { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import PageContainer from "./shared/PageContainer";

function HeroSection() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (e) => {
    e?.preventDefault();
    dispatch(setSearchedQuery(query.trim()));
    navigate("/browse");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/70 via-background to-background pt-10 pb-5 sm:pt-14 sm:pb-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[42rem] rounded-full bg-primary/10 blur-3xl"
      />

      <PageContainer className="relative text-center">
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-5"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-xs sm:text-sm font-semibold text-[var(--brand-accent)] shadow-xs">
            <Sparkles className="size-3.5" />
            No. 1 Job Hunt Platform
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            Search, Apply &amp; Land Your{" "}
            <button
              type="button"
              onClick={() => navigate("/browse")}
              className="text-primary hover:text-[#5b30a6] transition-colors cursor-pointer"
            >
              Dream Job
            </button>
          </h1>

          <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            Explore curated openings from fast-growing startups and leading tech teams. Filter by role, location, and salary in seconds.
          </p>

          <form
            onSubmit={searchJobHandler}
            className="mt-2 flex w-full max-w-xl items-center rounded-full border border-border bg-card p-1.5 pl-4 shadow-md focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 transition"
          >
            <Search className="size-4 text-muted-foreground shrink-0 mr-2.5" />
            <input
              type="text"
              placeholder="Search by job title, skill, or location..."
              aria-label="Search jobs"
              className="w-full bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground outline-none border-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button
              type="submit"
              className="rounded-full bg-primary hover:bg-[#5b30a6] px-5 h-10 cursor-pointer shrink-0"
            >
              Search
            </Button>
          </form>
        </Motion.div>
      </PageContainer>
    </section>
  );
}

export default HeroSection;
