import React, { useEffect } from "react";
import HeroSection from "./HeroSection";
import CategoryCarousel from "./CategoryCarousel";
import LatestJobs from "./LatestJobs";
import FeaturedJobs from "./FeaturedJobs";
import HowItWorks from "./HowItWorks";
import HomeCTA from "./HomeCTA";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  useGetAllJobs();
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    if (user?.role === "recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <CategoryCarousel />
      <LatestJobs />
      <FeaturedJobs />
      <HowItWorks />
      <HomeCTA />
    </div>
  );
};

export default Home;
