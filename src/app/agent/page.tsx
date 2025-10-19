"use client";

import { useState, useEffect, useRef } from "react";
import { VoiceAgentInterface } from "@/components/voice-agent-interface";
import { ConversationSidebar } from "@/components/conversation-sidebar";
import { CommandHistory } from "@/components/command-history";
import { UserPreferences } from "@/components/user-preferences";
import { Button } from "@/components/ui/button";
import { Settings, History, Menu, X } from "lucide-react";

export default function AgentPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <div 
        className={`${
          sidebarOpen ? "w-80" : "w-0"
        } transition-all duration-300 border-r border-border bg-card flex-shrink-0`}
      >
        <div className={`${sidebarOpen ? "opacity-100" : "opacity-0"} transition-opacity h-full`}>
          <ConversationSidebar
            selectedId={selectedConversationId}
            onSelect={setSelectedConversationId}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
            <h1 className="text-xl font-semibold">JARVIS Voice Agent</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={showCommands ? "default" : "ghost"}
              size="icon"
              onClick={() => {
                setShowCommands(!showCommands);
                setShowPreferences(false);
              }}
            >
              <History className="size-5" />
            </Button>
            <Button
              variant={showPreferences ? "default" : "ghost"}
              size="icon"
              onClick={() => {
                setShowPreferences(!showPreferences);
                setShowCommands(false);
              }}
            >
              <Settings className="size-5" />
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Voice Interface */}
          <div className="flex-1">
            <VoiceAgentInterface
              conversationId={selectedConversationId}
              onConversationCreate={(id) => setSelectedConversationId(id)}
            />
          </div>

          {/* Right Panel */}
          {(showPreferences || showCommands) && (
            <div className="w-96 border-l border-border bg-card overflow-y-auto">
              {showPreferences && <UserPreferences userId="user_001" />}
              {showCommands && <CommandHistory userId="user_001" />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}