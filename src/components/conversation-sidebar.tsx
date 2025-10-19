"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Plus, MessageSquare, Search, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Conversation {
  id: number;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

interface ConversationSidebarProps {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function ConversationSidebar({
  selectedId,
  onSelect,
}: ConversationSidebarProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    setIsLoading(true);
    try {
      const url = searchQuery
        ? `/api/conversations?limit=50&search=${encodeURIComponent(searchQuery)}`
        : `/api/conversations?limit=50`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to load conversations");
      
      const data = await response.json();
      setConversations(data);
    } catch (error) {
      toast.error("Failed to load conversations");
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
          title: `New Conversation ${new Date().toLocaleString()}`,
        }),
      });

      if (!response.ok) throw new Error("Failed to create conversation");
      
      const newConversation = await response.json();
      setConversations((prev) => [newConversation, ...prev]);
      onSelect(newConversation.id);
      toast.success("New conversation created");
    } catch (error) {
      toast.error("Failed to create conversation");
      console.error(error);
    }
  };

  const deleteConversation = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    
    try {
      const response = await fetch(`/api/conversations?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete conversation");
      
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (selectedId === id) {
        onSelect(conversations[0]?.id || null);
      }
      toast.success("Conversation deleted");
    } catch (error) {
      toast.error("Failed to delete conversation");
      console.error(error);
    }
  };

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      loadConversations();
    }, 300);

    return () => clearTimeout(delaySearch);
  }, [searchQuery]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <Button
          onClick={createNewConversation}
          className="w-full"
        >
          <Plus className="size-4 mr-2" />
          New Conversation
        </Button>
        
        <div className="mt-3 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : conversations.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            <MessageSquare className="size-8 mx-auto mb-2 opacity-50" />
            <p>No conversations yet</p>
          </div>
        ) : (
          <div className="p-2">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => onSelect(conversation.id)}
                className={`w-full text-left p-3 rounded-lg mb-1 group transition-colors ${
                  selectedId === conversation.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">
                      {conversation.title}
                    </p>
                    <p className={`text-xs mt-1 ${
                      selectedId === conversation.id
                        ? "opacity-80"
                        : "text-muted-foreground"
                    }`}>
                      {new Date(conversation.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => deleteConversation(conversation.id, e)}
                    className={`size-7 opacity-0 group-hover:opacity-100 transition-opacity ${
                      selectedId === conversation.id
                        ? "text-primary-foreground hover:bg-primary-foreground/20"
                        : ""
                    }`}
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </button>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}