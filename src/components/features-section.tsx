"use client";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  ArrowUp,
  Globe,
  Play,
  Plus,
  Signature,
  Sparkles,
  GitFork,
  Eye,
  Star,
  Brain,
  Workflow,
  Zap,
  Database,
  Shield,
  Plug,
  Mic,
  Volume2,
  MessageCircle,
  Bot,
  Cpu,
  Settings,
  MemoryStick,
  Headphones,
  Command
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <section id="features">
      <div className="py-24">
        <div className="mx-auto w-full max-w-3xl px-6">
          <motion.h2
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-foreground text-balance text-3xl font-semibold md:text-4xl"
          >
            <span className="text-muted-foreground">
              Advanced JARVIS Voice AI
            </span>{" "}
            All Features Combined
          </motion.h2>
          <div className="mt-12 grid gap-12 sm:grid-cols-2">
            {/* Feature 1 */}
            <div className="col-span-full space-y-4">
              <Card className="overflow-hidden px-6 sm:col-span-2">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mask-b-from-75% mx-auto -mt-2 max-w-sm px-2 pt-8"
                >
                  <VoiceInteractionIllustration />
                </motion.div>
              </Card>
              <div className="max-w-md sm:col-span-3">
                <motion.h3 className="text-foreground text-lg font-semibold">
                  Natural Voice Communication
                </motion.h3>
                <motion.p className="text-muted-foreground mt-3 text-balance">
                  Speech-to-speech interaction with confident, warm tone.
                  Responds naturally like JARVIS from Iron Man films.
                </motion.p>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="grid grid-rows-[1fr_auto] space-y-4">
              <Card className="p-6">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <TaskExecutionIllustration />
                </motion.div>
              </Card>
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  Real Task Performance
                </h3>
                <p className="text-muted-foreground mt-3 text-balance">
                  Opens apps, searches files, tells time & weather, answers
                  coding questions instantly.
                </p>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="grid grid-rows-[1fr_auto] space-y-4">
              <Card className="overflow-hidden p-6">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <IntelligentMemoryIllustration />
                </motion.div>
              </Card>
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  Context & Memory Management
                </h3>
                <p className="text-muted-foreground mt-3 text-balance">
                  Maintains conversation flow with wake word detection.
                  Understands follow-ups seamlessly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const VoiceInteractionIllustration = () => {
  return (
    <Card
      aria-hidden
      className="p-4 transition-transform duration-200 group-hover:translate-y-0"
    >
      {/* Voice Interface Header */}
      <div className="mb-4 flex items-center gap-3">
        <div className="bg-foreground/5 flex size-8 items-center justify-center rounded-lg border">
          <Bot className="size-4 text-foreground/60" />
        </div>
        <div>
          <div className="text-sm font-medium">JARVIS Voice AI</div>
          <div className="text-muted-foreground text-xs flex items-center gap-1">
            <div className="bg-green-500 size-1.5 rounded-full"></div>
            Active & Listening
          </div>
        </div>
      </div>

      {/* Voice Commands */}
      <div className="mb-4 flex gap-4 text-muted-foreground">
        <div className="flex items-center gap-1">
          <Mic className="size-3" />
          <span className="text-xs">Speech Input</span>
        </div>
        <div className="flex items-center gap-1">
          <Volume2 className="size-3" />
          <span className="text-xs">Voice Output</span>
        </div>
        <div className="flex items-center gap-1">
          <Command className="size-3" />
          <span className="text-xs">Wake Word</span>
        </div>
      </div>

      {/* Conversation Flow */}
      <div className="bg-foreground/5 rounded-lg p-3 space-y-2 border">
        <div className="text-muted-foreground text-xs font-medium mb-2">
          Voice Interaction
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-blue-500 size-1.5 rounded-full"></div>
            <span>User: "Hey JARVIS, open YouTube"</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-green-500 size-1.5 rounded-full"></div>
            <span>JARVIS: "Certainly, opening YouTube"</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-blue-500 size-1.5 rounded-full"></div>
            <span>User: "What's the weather?"</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-green-500 size-1.5 rounded-full"></div>
            <span>JARVIS: "Currently 28°C and sunny"</span>
          </div>
        </div>
      </div>

      {/* Personality Badge */}
      <div className="mt-3 flex justify-center">
        <div className="bg-foreground/10 text-foreground/80 px-2 py-1 rounded-full text-xs font-medium border">
          Confident & Intelligent
        </div>
      </div>
    </Card>
  );
};

const TaskExecutionIllustration = () => {
  return (
    <Card aria-hidden className="p-4">
      {/* Task Processor */}
      <div className="mb-4 flex justify-center">
        <div className="bg-foreground/10 flex size-10 items-center justify-center rounded-full border">
          <Cpu className="size-5 text-foreground/60" />
        </div>
      </div>

      {/* Task Status */}
      <div className="mb-4 text-center">
        <div className="text-sm font-medium">Task Executor</div>
        <div className="text-muted-foreground text-xs flex items-center justify-center gap-1 mt-1">
          <div className="bg-green-500 size-1.5 rounded-full animate-pulse"></div>
          Processing Commands
        </div>
      </div>

      {/* Task Categories */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="bg-foreground/5 flex size-6 items-center justify-center rounded-lg border">
            <Play className="size-3 text-foreground/60" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-foreground/80">
              App Control
            </div>
            <div className="bg-foreground/10 h-1 rounded-full mt-1">
              <div className="bg-green-500 h-full w-full rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-foreground/5 flex size-6 items-center justify-center rounded-lg border">
            <Globe className="size-3 text-foreground/60" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-foreground/80">
              Web Search
            </div>
            <div className="bg-foreground/10 h-1 rounded-full mt-1">
              <div className="bg-green-500 h-full w-4/5 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-foreground/5 flex size-6 items-center justify-center rounded-lg border">
            <Settings className="size-3 text-foreground/60" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-foreground/80">
              System Info
            </div>
            <div className="bg-foreground/10 h-1 rounded-full mt-1">
              <div className="bg-green-500 h-full w-3/4 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Execution Status */}
      <div className="mt-4 text-center">
        <div className="text-muted-foreground text-xs">
          Executing tasks efficiently...
        </div>
      </div>
    </Card>
  );
};

const IntelligentMemoryIllustration = () => {
  return (
    <div aria-hidden className="relative">
      {/* Main Memory Core */}
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-center">
          <div className="bg-foreground/10 flex size-8 items-center justify-center rounded-full border">
            <MemoryStick className="size-4 text-foreground/60" />
          </div>
        </div>

        <div className="text-center mb-4">
          <div className="text-sm font-medium">Context Management</div>
          <div className="text-muted-foreground text-xs">Smart Memory System</div>
        </div>

        {/* Memory Features */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <MessageCircle className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Context Flow
            </div>
          </div>
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <Headphones className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Wake Word
            </div>
          </div>
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <Brain className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Follow-ups
            </div>
          </div>
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <Workflow className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              User Intent
            </div>
          </div>
        </div>
      </Card>

      {/* Memory Connections */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="bg-foreground/10 h-px w-full"></div>
      </div>
    </div>
  );
};