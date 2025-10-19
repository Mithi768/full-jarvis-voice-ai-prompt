"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Mic, MicOff, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: number;
  conversationId: number;
  role: "user" | "assistant";
  content: string;
  audioUrl?: string;
  createdAt: string;
}

interface VoiceAgentInterfaceProps {
  conversationId: number | null;
  onConversationCreate: (id: number) => void;
}

export function VoiceAgentInterface({
  conversationId,
  onConversationCreate,
}: VoiceAgentInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load messages for selected conversation
  useEffect(() => {
    if (conversationId) {
      loadMessages();
    } else {
      setMessages([]);
    }
  }, [conversationId]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const loadMessages = async () => {
    if (!conversationId) return;
    
    setIsLoading(true);
    try {
      const response = await fetch(`/api/messages?conversationId=${conversationId}&limit=100`);
      if (!response.ok) throw new Error("Failed to load messages");
      
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      toast.error("Failed to load messages");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const createNewConversation = async () => {
    try {
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user_001",
          title: `Conversation ${new Date().toLocaleString()}`,
        }),
      });

      if (!response.ok) throw new Error("Failed to create conversation");
      
      const newConversation = await response.json();
      onConversationCreate(newConversation.id);
      return newConversation.id;
    } catch (error) {
      toast.error("Failed to create conversation");
      console.error(error);
      return null;
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    let currentConversationId = conversationId;

    // Create new conversation if none selected
    if (!currentConversationId) {
      currentConversationId = await createNewConversation();
      if (!currentConversationId) return;
    }

    const userMessage = inputText.trim();
    setInputText("");
    setIsLoading(true);

    try {
      // Send user message
      const userResponse = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: currentConversationId,
          role: "user",
          content: userMessage,
        }),
      });

      if (!userResponse.ok) throw new Error("Failed to send message");
      
      const userMsg = await userResponse.json();
      setMessages((prev) => [...prev, userMsg]);

      // Simulate JARVIS response (in production, this would call an AI service)
      const assistantResponse = generateJarvisResponse(userMessage);
      
      const assistantResponseData = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: currentConversationId,
          role: "assistant",
          content: assistantResponse,
        }),
      });

      if (!assistantResponseData.ok) throw new Error("Failed to get response");
      
      const assistantMsg = await assistantResponseData.json();
      setMessages((prev) => [...prev, assistantMsg]);

      // Create command record
      await fetch("/api/commands", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user_001",
          commandText: userMessage,
          status: "completed",
          result: assistantResponse,
        }),
      });

    } catch (error) {
      toast.error("Failed to send message");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      toast.info("Voice input activated (demo mode)");
      // In production, integrate with Web Speech API or similar
    } else {
      toast.info("Voice input deactivated");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Messages Area */}
      <ScrollArea className="flex-1 p-6" ref={scrollRef}>
        {!conversationId && messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Mic className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Hello, I'm JARVIS</h2>
            <p className="text-muted-foreground max-w-md">
              Your advanced AI voice assistant. Start a new conversation or select one from the sidebar.
            </p>
          </div>
        ) : isLoading && messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-4 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className="text-xs opacity-70 mt-2">
                    {new Date(message.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border p-4 bg-card">
        <div className="max-w-4xl mx-auto flex gap-2">
          <Button
            variant={isListening ? "default" : "outline"}
            size="icon"
            onClick={toggleVoiceInput}
            className="flex-shrink-0"
          >
            {isListening ? <Mic className="size-5" /> : <MicOff className="size-5" />}
          </Button>
          
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your command or question..."
            disabled={isLoading}
            className="flex-1"
          />
          
          <Button
            onClick={sendMessage}
            disabled={!inputText.trim() || isLoading}
            className="flex-shrink-0"
          >
            {isLoading ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <Send className="size-5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

// Simulate JARVIS responses (in production, replace with actual AI service)
function generateJarvisResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
    return "Good day, sir. How may I assist you?";
  }
  
  if (lowerMessage.includes("weather")) {
    return "Currently, it's 72 degrees Fahrenheit with clear skies. Quite pleasant weather today, sir.";
  }
  
  if (lowerMessage.includes("open") || lowerMessage.includes("launch")) {
    return "Opening the requested application now, sir.";
  }
  
  if (lowerMessage.includes("time")) {
    return `The current time is ${new Date().toLocaleTimeString()}, sir.`;
  }
  
  if (lowerMessage.includes("news")) {
    return "Here are today's top headlines: Tech stocks rally 2%, new climate agreement signed, and local innovation summit announced. Would you like details on any of these, sir?";
  }
  
  if (lowerMessage.includes("thank")) {
    return "You're quite welcome, sir. Always happy to assist.";
  }

  return "Understood, sir. I've processed your request. Is there anything else I can help you with?";
}