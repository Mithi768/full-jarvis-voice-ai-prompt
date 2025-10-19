"use client";
import { MoveUpRight, Star, Mic, Volume2, Brain, Settings, MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

const HowItWorks = () => {
  return (
    <section className="" id="how-it-works">
      <div className="mx-auto max-w-7xl px-0 sm:px-8">
        <div className="container max-w-6xl px-4">
          <div className="mx-auto flex  max-w-4xl flex-col  gap-6 ">
            <div className="mb-2 max-w-4xl">
              <motion.h2
                initial={{ opacity: 0, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-foreground text-balance text-3xl font-semibold md:text-5xl"
              >
                <span className="text-muted-foreground">
                  Meet JARVIS - Your
                </span>{" "}
                Advanced AI Voice Assistant
              </motion.h2>
            </div>
            <p className="text-muted-foreground max-w-[30rem] text-balance text-left text-base leading-snug tracking-wide sm:text-lg">
              Experience natural speech-to-speech interaction with intelligent
              task automation and personality-driven responses.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-start space-y-3 rounded-lg border border-border/50 bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Mic className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Voice Recognition</h3>
              <p className="text-sm text-muted-foreground">
                Advanced speech-to-text processing with wake word detection and natural conversation flow.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-col items-start space-y-3 rounded-lg border border-border/50 bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Volume2 className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Natural Speech</h3>
              <p className="text-sm text-muted-foreground">
                Human-like voice responses with personality, emotion, and contextual understanding.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col items-start space-y-3 rounded-lg border border-border/50 bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Brain className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Smart Automation</h3>
              <p className="text-sm text-muted-foreground">
                Execute tasks like opening apps, searching files, weather updates, and code assistance.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-start space-y-3 rounded-lg border border-border/50 bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Context Memory</h3>
              <p className="text-sm text-muted-foreground">
                Maintains conversation history and understands follow-up questions without repetition.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col items-start space-y-3 rounded-lg border border-border/50 bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Settings className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Real-time Processing</h3>
              <p className="text-sm text-muted-foreground">
                Instant responses with streaming audio output and efficient task execution.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: true }}
              className="flex flex-col items-start space-y-3 rounded-lg border border-border/50 bg-card/30 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Iron Man Personality</h3>
              <p className="text-sm text-muted-foreground">
                Confident, intelligent, and warm communication style inspired by Tony Stark's JARVIS.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="relative mt-16 aspect-[1.2/1] overflow-hidden sm:-right-[10%] sm:right-auto sm:mt-16 sm:aspect-[2.788990826/1]">
          <div
            aria-hidden
            className="bg-linear-to-b to-background absolute inset-0 z-40 from-transparent from-35% "
          />
          <div className="absolute left-[8%] top-[11%] z-10 aspect-[0.7/1] w-[80%] sm:left-[4%] sm:w-[45%]">
            <div className="size-full [transform:rotateY(-30deg)_rotateX(-18deg)_rotate(-4deg)]">
              <img
                src="https://cdn.dribbble.com/userupload/18075737/file/original-d22337d78029b934b35c781ac7e36d06.png?resize=1504x1128&vertical=center"
                alt=""
                className="block size-full object-cover object-left"
              />
            </div>
          </div>
          <div className="absolute left-[70%] top-0 z-20 aspect-[0.7/1] w-[73%] -translate-x-1/2 sm:left-1/2 sm:w-[38%]">
            <div className="size-full shadow-[-25px_0px_20px_0px_rgba(0,0,0,.04)] [transform:rotateY(-30deg)_rotateX(-18deg)_rotate(-4deg)]">
              <img
                src="/app-ui.png"
                alt=""
                className="block size-full object-cover  object-left"
              />
            </div>
          </div>
          <div className="absolute -right-[45%] top-[3%] z-30 aspect-[0.7/1] w-[85%] sm:-right-[2%] sm:w-[50%]">
            <div className="size-full shadow-[-25px_0px_20px_0px_rgba(0,0,0,.04)] [transform:rotateY(-30deg)_rotateX(-18deg)_rotate(-4deg)]">
              <img
                src="https://cdn.dribbble.com/userupload/18075737/file/original-d22337d78029b934b35c781ac7e36d06.png?resize=1504x1128&vertical=center"
                alt=""
                className="block size-full object-cover object-left"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { HowItWorks };