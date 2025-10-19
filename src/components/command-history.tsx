"use client";

import { useState, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Terminal, CheckCircle, XCircle, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Command {
  id: number;
  userId: string;
  commandText: string;
  status: "pending" | "completed" | "failed";
  result: string | null;
  createdAt: string;
}

interface CommandHistoryProps {
  userId: string;
}

export function CommandHistory({ userId }: CommandHistoryProps) {
  const [commands, setCommands] = useState<Command[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadCommands();
    
    // Auto-refresh every 5 seconds
    const interval = setInterval(loadCommands, 5000);
    return () => clearInterval(interval);
  }, [userId]);

  const loadCommands = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/commands?userId=${userId}&limit=50`);
      if (!response.ok) throw new Error("Failed to load commands");
      
      const data = await response.json();
      setCommands(data);
    } catch (error) {
      toast.error("Failed to load command history");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: Command["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="size-4 text-green-500" />;
      case "failed":
        return <XCircle className="size-4 text-red-500" />;
      case "pending":
        return <Clock className="size-4 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: Command["status"]) => {
    const variants: Record<Command["status"], "default" | "destructive" | "secondary"> = {
      completed: "default",
      failed: "destructive",
      pending: "secondary",
    };

    return (
      <Badge variant={variants[status]} className="capitalize">
        {status}
      </Badge>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <Terminal className="size-5" />
          <h2 className="text-lg font-semibold">Command History</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Recent commands and their status
        </p>
      </div>

      {/* Commands List */}
      <ScrollArea className="flex-1 p-4">
        {isLoading && commands.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : commands.length === 0 ? (
          <div className="text-center py-12 text-sm text-muted-foreground">
            <Terminal className="size-8 mx-auto mb-2 opacity-50" />
            <p>No commands yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {commands.map((command) => (
              <div
                key={command.id}
                className="p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(command.status)}
                    <p className="font-medium text-sm">{command.commandText}</p>
                  </div>
                  {getStatusBadge(command.status)}
                </div>
                
                {command.result && (
                  <p className="text-sm text-muted-foreground mb-2">
                    {command.result}
                  </p>
                )}
                
                <p className="text-xs text-muted-foreground">
                  {new Date(command.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}