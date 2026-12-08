import React from "react";
import { skillCategories } from "@/data";

const Skills = () => {
  return (
    <section id="skills" className="py-20 w-full">
      <h1 className="heading">
        Technical <span className="text-purple">skills &amp; stack</span>
      </h1>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((group) => (
          <div
            key={group.id}
            className="rounded-3xl border border-white/[0.1] p-6 transition duration-200 hover:border-purple/50"
            style={{
              background: "rgb(4,7,29)",
              backgroundImage:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
            }}
          >
            <h2 className="text-xl font-bold text-purple mb-4">
              {group.category}
            </h2>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs md:text-sm font-medium rounded-lg border border-white/[0.08] bg-[#10132E] text-white-100 hover:border-purple/40 hover:text-white transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;