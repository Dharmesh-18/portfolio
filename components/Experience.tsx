import React from "react";
import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <section id="experience" className="py-20 w-full">
      <h1 className="heading">
        My <span className="text-purple">work experience</span>
      </h1>

      <div className="w-full mt-12 grid lg:grid-cols-2 grid-cols-1 gap-10">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 10000}
            borderRadius="1.75rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundImage:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem * 0.96)`,
            }}
            className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800 cursor-default"
          >
            <div className="flex lg:flex-row flex-col lg:items-start p-4 py-6 md:p-6 lg:p-10 gap-4 w-full text-start">
              <img
                src={card.thumbnail}
                alt={card.title}
                className="lg:w-28 md:w-20 w-16 shrink-0"
              />
              <div className="lg:ms-4 w-full">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    {card.title}
                  </h2>
                  <span className="text-xs md:text-sm font-medium text-blue-100 bg-white/[0.06] px-3 py-1 rounded-full w-fit">
                    {card.period}
                  </span>
                </div>

                <h3 className="text-sm md:text-base font-semibold text-purple mt-1">
                  {card.organization}
                </h3>

                <p className="text-xs md:text-sm text-purple/90 font-medium mt-3 leading-relaxed">
                  <span className="text-white font-semibold">Tech Stack:</span>{" "}
                  {card.skills}
                </p>

                <div className="mt-5 space-y-5">
                  {card.projects.map((project, pIndex) => (
                    <div
                      key={pIndex}
                      className="border-t border-white/[0.08] pt-4 first:border-t-0 first:pt-0"
                    >
                      <h4 className="text-base md:text-lg font-bold text-white mb-2">
                        {project.name}
                      </h4>
                      <ul className="space-y-2">
                        {project.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-white-100 text-sm md:text-base font-normal leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-purple mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;