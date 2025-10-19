import React from "react";

import { TextReveal } from "@/components/magicui/text-reveal";

const TextRevealSection = () => {
  return (
    <section className="dark bg-background my-0 ">
      <div className=" flex flex-col items-center justify-center">
        <TextReveal className="font-medium">
          JARVIS is the advanced AI voice assistant framework designed to 
          understand natural speech, perform real-world tasks, and respond 
          with Iron Man-level intelligence. Your personal AI companion awaits.
        </TextReveal>
      </div>
    </section>
  );
};

export { TextRevealSection };