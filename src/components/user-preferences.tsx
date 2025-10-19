"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Settings, Save, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Preferences {
  id?: number;
  userId: string;
  voiceModel: string;
  language: string;
  wakeWord: string;
  autoResponse: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface UserPreferencesProps {
  userId: string;
}

export function UserPreferences({ userId }: UserPreferencesProps) {
  const [preferences, setPreferences] = useState<Preferences>({
    userId,
    voiceModel: "en-US-Neural2-J",
    language: "en-US",
    wakeWord: "Hey JARVIS",
    autoResponse: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadPreferences();
  }, [userId]);

  const loadPreferences = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/user-preferences?userId=${userId}`);
      if (!response.ok) throw new Error("Failed to load preferences");
      
      const data = await response.json();
      if (data.length > 0) {
        setPreferences(data[0]);
      }
    } catch (error) {
      console.error("Failed to load preferences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const savePreferences = async () => {
    setIsSaving(true);
    try {
      if (preferences.id) {
        // Update existing preferences
        const response = await fetch(`/api/user-preferences?id=${preferences.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            voiceModel: preferences.voiceModel,
            language: preferences.language,
            wakeWord: preferences.wakeWord,
            autoResponse: preferences.autoResponse,
          }),
        });

        if (!response.ok) throw new Error("Failed to update preferences");
        
        const updated = await response.json();
        setPreferences(updated);
        toast.success("Preferences updated successfully");
      } else {
        // Create new preferences
        const response = await fetch("/api/user-preferences", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(preferences),
        });

        if (!response.ok) throw new Error("Failed to save preferences");
        
        const created = await response.json();
        setPreferences(created);
        toast.success("Preferences saved successfully");
      }
    } catch (error) {
      toast.error("Failed to save preferences");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <Settings className="size-5" />
          <h2 className="text-lg font-semibold">Preferences</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Customize your JARVIS experience
        </p>
      </div>

      {/* Settings Form */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-6">
          {/* Voice Model */}
          <div className="space-y-2">
            <Label htmlFor="voiceModel">Voice Model</Label>
            <Select
              value={preferences.voiceModel}
              onValueChange={(value) =>
                setPreferences({ ...preferences, voiceModel: value })
              }
            >
              <SelectTrigger id="voiceModel">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en-US-Neural2-J">
                  US English (Male) - Neural2-J
                </SelectItem>
                <SelectItem value="en-US-Neural2-D">
                  US English (Male) - Neural2-D
                </SelectItem>
                <SelectItem value="en-GB-Neural2-B">
                  British English (Male) - Neural2-B
                </SelectItem>
                <SelectItem value="en-US-Neural2-F">
                  US English (Female) - Neural2-F
                </SelectItem>
                <SelectItem value="en-GB-Neural2-C">
                  British English (Female) - Neural2-C
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Language */}
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select
              value={preferences.language}
              onValueChange={(value) =>
                setPreferences({ ...preferences, language: value })
              }
            >
              <SelectTrigger id="language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en-US">English (US)</SelectItem>
                <SelectItem value="en-GB">English (UK)</SelectItem>
                <SelectItem value="es-ES">Spanish</SelectItem>
                <SelectItem value="fr-FR">French</SelectItem>
                <SelectItem value="de-DE">German</SelectItem>
                <SelectItem value="ja-JP">Japanese</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Wake Word */}
          <div className="space-y-2">
            <Label htmlFor="wakeWord">Wake Word</Label>
            <Input
              id="wakeWord"
              value={preferences.wakeWord}
              onChange={(e) =>
                setPreferences({ ...preferences, wakeWord: e.target.value })
              }
              placeholder="Hey JARVIS"
            />
            <p className="text-xs text-muted-foreground">
              The phrase to activate voice commands
            </p>
          </div>

          {/* Auto Response */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="autoResponse">Auto Response</Label>
              <p className="text-xs text-muted-foreground">
                Automatically respond to commands
              </p>
            </div>
            <Switch
              id="autoResponse"
              checked={preferences.autoResponse}
              onCheckedChange={(checked) =>
                setPreferences({ ...preferences, autoResponse: checked })
              }
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-border">
        <Button
          onClick={savePreferences}
          disabled={isSaving}
          className="w-full"
        >
          {isSaving ? (
            <>
              <Loader2 className="size-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="size-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
}