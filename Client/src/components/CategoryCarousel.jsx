import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import { motion as Motion } from "framer-motion";
import PageContainer from "./shared/PageContainer";

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "Full Stack Developer",
  "DevOps Engineer",
  "Cyber Security",
];

function CategoryCarousel() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <Motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35 }}
      className="py-3 sm:py-4"
    >
      <PageContainer>
        <div className="px-10 sm:px-12">
          <Carousel opts={{ align: "start" }} className="w-full max-w-3xl mx-auto">
            <CarouselContent className="-ml-2">
              {categories.map((cat) => (
                <CarouselItem key={cat} className="pl-2 basis-auto">
                  <Button
                    type="button"
                    onClick={() => searchJobHandler(cat)}
                    variant="outline"
                    className="rounded-full cursor-pointer border-border bg-card hover:border-primary/40 hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {cat}
                  </Button>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="cursor-pointer" />
            <CarouselNext className="cursor-pointer" />
          </Carousel>
        </div>
      </PageContainer>
    </Motion.section>
  );
}

export default CategoryCarousel;
