"use client";

import { create } from "zustand";

interface SoundSettings {
  enabled: boolean;
  volume: number;
  events: {
    newMessage: boolean;
    newMention: boolean;
    transfer: boolean;
    error: boolean;
    newLead: boolean;
  };
}

interface NotificationStore {
  settings: SoundSettings;
  updateSettings: (settings: Partial<SoundSettings>) => void;
  playNotificationSound: (type: keyof SoundSettings["events"]) => void;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  settings: {
    enabled: true,
    volume: 0.5,
    events: {
      newMessage: true,
      newMention: true,
      transfer: true,
      error: true,
      newLead: true,
    },
  },
  updateSettings: (newSettings) => set((state) => ({
    settings: { ...state.settings, ...newSettings }
  })),
  playNotificationSound: (type) => {
    const { settings } = get();
    if (!settings.enabled || !settings.events[type]) return;

    // In a real app, you would load these from public folder
    const sounds: Record<string, string> = {
      newMessage: "https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3",
      newMention: "https://assets.mixkit.co/active_storage/sfx/2857/2857-preview.mp3",
      transfer: "https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3",
      error: "https://assets.mixkit.co/active_storage/sfx/2359/2359-preview.mp3",
      newLead: "https://assets.mixkit.co/active_storage/sfx/2361/2361-preview.mp3",
    };

    const audio = new Audio(sounds[type]);
    audio.volume = settings.volume;
    audio.play().catch(e => console.log("Audio play blocked by browser", e));
  }
}));
