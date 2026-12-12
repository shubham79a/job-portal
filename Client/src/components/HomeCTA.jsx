import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion as Motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Building2 } from "lucide-react";
import PageContainer from "./shared/PageContainer";
import { Button } from "./ui/button";

function HomeCTA() {
  const { user } = useSelector((store) => store.auth);

  return (
    <Motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="pb-14 sm:pb-16"
    >
      <PageContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col justify-between rounded-2xl border border-primary/20 bg-gradient-to-br from-primary to-[#4f2696] p-6 sm:p-8 text-primary-foreground shadow-sm">
            <div>
              <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-white/15">
                <BriefcaseBusiness className="size-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                Ready for your next career move?
              </h3>
              <p className="mt-2 text-sm text-white/85 leading-relaxed">
                Browse active engineering, product, and design openings and apply directly with your saved profile.
              </p>
            </div>
            <div className="mt-6">
              <Button
                asChild
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 font-semibold"
              >
                <Link to={user ? "/jobs" : "/signup"} className="inline-flex items-center gap-2">
                  <span>{user ? "Browse Open Jobs" : "Create Candidate Account"}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
            <div>
              <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-orange-50 text-[var(--brand-accent)]">
                <Building2 className="size-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Hiring top talent for your team?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Register your company, publish open positions in minutes, and review applicant resumes in one dashboard.
              </p>
            </div>
            <div className="mt-6">
              <Button asChild variant="outline" className="font-semibold">
                <Link to="/signup" className="inline-flex items-center gap-2">
                  <span>Start Hiring</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </Motion.section>
  );
}

export default HomeCTA;
