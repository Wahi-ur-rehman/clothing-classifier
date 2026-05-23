export interface User {
  id: string;
  name: string;
  email: string;
  onboarded: boolean;
  isPro: boolean;
  permissions: {
    location: boolean;
    contacts: boolean;
    calendar: boolean;
  };
}

export type MemoryType = 'task' | 'note' | 'idea';
export type MemoryStatus = 'active' | 'done' | 'snoozed' | 'archived';
export type TriggerType = 'location' | 'contact' | 'calendar' | 'time' | 'none';

export interface Memory {
  id: string;
  userId: string;
  title: string;
  snippet: string;
  type: MemoryType;
  status: MemoryStatus;
  tags: string[];
  createdAt: string; // ISO string
  triggerType: TriggerType;
  triggerDetail?: string; // e.g. "Near Grocery Store", "Chat with Ahmed"
  locationText?: string; // e.g. "Tokyo Art Gallery", "Blue Bottle, Palo Alto"
  imageUrl?: string;
  audioDuration?: string; // e.g. "0:45", "1:12"
  personName?: string;
  personRole?: string;
  personAvatar?: string;
  aiSynthesized?: boolean;
}

export interface SavedLocation {
  id: string;
  userId: string;
  name: string;
  address: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'mnemo';
  text: string;
  timestamp: string;
  suggestedMemory?: Memory;
  isThinking?: boolean;
}

export interface UserSettings {
  userId: string;
  quietHoursEnabled: boolean;
  quietHoursStart: string; // e.g. "22:00"
  quietHoursEnd: string; // e.g. "07:00"
  contactTriggersEnabled: boolean;
}
