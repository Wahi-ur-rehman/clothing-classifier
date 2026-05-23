import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { Memory, SavedLocation, User, UserSettings } from './types';

const DB_PATH = path.join(process.cwd(), 'memories_db.json');

interface DatabaseSchema {
  users: Array<User & { passwordHash: string; salt: string }>;
  memories: Memory[];
  settings: UserSettings[];
  locations: SavedLocation[];
}

// Hash password synchronously
export function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}

// Pre-seeded database with exact items from the high-fidelity mockups
const initialDB: DatabaseSchema = {
  users: [
    {
      id: 'default-user',
      name: 'Evelyn S. Stone',
      email: 'evelyn@mnemo.ai',
      passwordHash: hashPassword('Mnemo@2026!Admin', 'default-salt'),
      salt: 'default-salt',
      onboarded: true,
      isPro: true,
      permissions: {
        location: true,
        contacts: true,
        calendar: true,
      },
    },
  ],
  memories: [
    {
      id: 'mem-1',
      userId: 'default-user',
      title: 'Decentralized Memory Mesh',
      snippet: "Thinking about a local-first sync protocol that doesn't rely on central servers. Should check the 'Peer-to-Peer' paper Sarah mentioned last week.",
      type: 'idea',
      status: 'active',
      tags: ['AI Research', 'Sarah'],
      createdAt: new Date().toISOString(),
      triggerType: 'none',
      triggerDetail: 'AI Synthesized',
    },
    {
      id: 'mem-2',
      userId: 'default-user',
      title: 'Renew Health Insurance',
      snippet: 'Deadline is Friday. Need to find the policy number in the drawer or digital vault.',
      type: 'task',
      status: 'active',
      tags: ['Urgent'],
      createdAt: new Date(Date.now() - 2.5 * 3600 * 1000).toISOString(),
      triggerType: 'none',
    },
    {
      id: 'mem-3',
      userId: 'default-user',
      title: 'Concept for Mnemo V2 UI',
      snippet: "The 'Subconscious' layer should be slightly darker to create better contrast with the active cards.",
      type: 'idea',
      status: 'active',
      tags: [],
      createdAt: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
      triggerType: 'location',
      triggerDetail: 'Blue Bottle, Palo Alto',
      locationText: 'Blue Bottle, Palo Alto',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjCz-qTrAi9XnsMv7cz5wwoD8ujZDq33punaf8m7QvtncC-DOVekySfdkq8Goj0W65E8ZiDdBWhi3-L2Ie6V0aOYdghUZmk--kAr54xvZ8BOH3D4O9o7Ftv3FRAfnzl-Qz0n94IXX3QRw9yNd6OzMoj5PGe7gU3PFuKB6lCxujbQzF_h8lMZVgQjZt866SQzU361nQf-xKRBWwwfbpQkDIx8aNrU9LfsvSeFzRTGa12jmmWzj6RsWN27si3uxTdPQZUlUG500J_kw',
    },
    {
      id: 'mem-4',
      userId: 'default-user',
      title: 'Voice Note: Book List',
      snippet: '"Remember to check out \'The Design of Everyday Things\' and that new Murakami book Sarah mentioned..."',
      type: 'note',
      status: 'active',
      tags: [],
      createdAt: new Date(Date.now() - 25 * 3600 * 1000).toISOString(),
      triggerType: 'none',
      audioDuration: '0:45',
    },
    {
      id: 'mem-5',
      userId: 'default-user',
      title: 'Pick up oat milk and organic sourdough',
      snippet: 'Last mentioned in "Kitchen Sync" 2 days ago.',
      type: 'task',
      status: 'active',
      tags: ['Grocery', 'High Priority'],
      createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
      triggerType: 'location',
      triggerDetail: 'Near Grocery Store',
      locationText: 'Near Grocery Store',
    },
    {
      id: 'mem-6',
      userId: 'default-user',
      title: 'Ask Ahmed about the architectural permit delay',
      snippet: 'Snippet: "Need to confirm if we need the structural engineer\'s signature first."',
      type: 'task',
      status: 'active',
      tags: ['Project X'],
      createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
      triggerType: 'contact',
      triggerDetail: 'Chat with Ahmed',
      personName: 'Ahmed',
      personRole: 'Structural Partner',
    },
    {
      id: 'mem-7',
      userId: 'default-user',
      title: 'Ahmed prefers Oatly over almond milk',
      snippet: 'Saved during coffee meeting on Tuesday.',
      type: 'note',
      status: 'active',
      tags: ['Preference'],
      createdAt: new Date(Date.now() - 74 * 3600 * 1000).toISOString(),
      triggerType: 'contact',
      triggerDetail: 'Chat with Ahmed',
      personName: 'Ahmed',
    },
    {
      id: 'mem-8',
      userId: 'default-user',
      title: 'Potential Marketing Strategy for Q3 Launch',
      snippet: '"I was thinking about the upcoming Q3 launch. We should focus more on organic growth loops rather than just heavy ad spend. Maybe we can leverage the early beta users by giving them exclusive \'founder\' status badges that they can share. Also, the messaging needs to stay focused on \'Calm Tech\'—it’s our biggest differentiator against the high-anxiety notification platforms. Sarah mentioned something about a podcast partnership; we should look into the \'Minimalist Modern\' show as their audience alignment is nearly perfect."',
      type: 'note',
      status: 'active',
      tags: ['Strategy', 'Q3 Launch', 'Professional'],
      createdAt: new Date(Date.now() - 96 * 3600 * 1000).toISOString(),
      triggerType: 'none',
      audioDuration: '1:12',
      locationText: 'Captured at Workspace',
      personName: 'Sarah Jenkins',
      personRole: 'Marketing Lead',
      personAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-wm8N-orAOVz9GDCGUvmv_F94S2PlIsl9sg_6P7AxtEe5jjlyDmbenpKBC0eKCc5jNXeBTdysDJsMawUVI4NPQtARUSf5k30ivvn4wjiuHwBWBT1KcvgQSzsFgqSXWjZH6l7R3j7stmAdN9Y_Q8u4N7k0EA8mI7fP2802CMYoyzMcDbEVwBXkgO6mGKY0tRJ16VGJ-7hNW-vwB4_7hyJXA1IHHNO-3k-UrIXynhPrZ-sq2QmYZvcksvkxZQnDsR2kxsB2FUpnY0c',
    },
    {
      id: 'mem-9',
      userId: 'default-user',
      title: 'Buy coffee',
      snippet: 'Buy espresso beans from local shop.',
      type: 'task',
      status: 'active',
      tags: ['Grocery'],
      createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      triggerType: 'none',
    },
    {
      id: 'mem-10',
      userId: 'default-user',
      title: 'Email Raza',
      snippet: 'Send invoice for the architectural consultation services next week.',
      type: 'task',
      status: 'active',
      tags: ['Work'],
      createdAt: new Date(Date.now() - 3600 * 1000).toISOString(),
      triggerType: 'none',
    }
  ],
  settings: [
    {
      userId: 'default-user',
      quietHoursEnabled: true,
      quietHoursStart: '22:00',
      quietHoursEnd: '07:00',
      contactTriggersEnabled: true,
    },
  ],
  locations: [
    {
      id: 'loc-1',
      userId: 'default-user',
      name: 'Home',
      address: '412 Maple Avenue, Brooklyn',
    },
    {
      id: 'loc-2',
      userId: 'default-user',
      name: 'The Studio',
      address: 'Dumbo Collective, Floor 4',
    },
    {
      id: 'loc-3',
      userId: 'default-user',
      name: 'Peak Health',
      address: 'Greenpoint Blvd',
    },
  ],
};

function readDB(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(initialDB, null, 2), 'utf-8');
      return initialDB;
    }
    const content = fs.readFileSync(DB_PATH, 'utf-8');
    const data: DatabaseSchema = JSON.parse(content);
    
    // Automatically repair/update old dummy password hash for the default demo account
    let updated = false;
    for (const u of data.users) {
      if (u.email.toLowerCase() === 'evelyn@mnemo.ai') {
        const oldHash = hashPassword('password', u.salt || 'default-salt');
        const newHash = hashPassword('Mnemo@2026!Admin', u.salt || 'default-salt');
        if (u.passwordHash === 'e69de29bb2d1d6434b8b29ae7752736b' || !u.passwordHash || u.passwordHash === oldHash) {
          u.passwordHash = newHash;
          u.salt = u.salt || 'default-salt';
          updated = true;
        }
      }
    }
    if (updated) {
      writeDB(data);
    }
    
    return data;
  } catch (error) {
    console.error('Error reading filesystem DB, falling back to in-memory:', error);
    return initialDB;
  }
}

function writeDB(data: DatabaseSchema) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing filesystem DB:', error);
  }
}

// Generate secure random string
export function generateSaltOrToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Database Helpers
export const db = {
  // Users
  getUserByEmail(email: string) {
    const data = readDB();
    return data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  getUserById(id: string) {
    const data = readDB();
    const found = data.users.find(u => u.id === id);
    if (!found) return null;
    const { passwordHash: _, salt: __, ...userPublic } = found;
    return userPublic as User;
  },

  createUser(name: string, email: string, passwordPlain: string): User {
    const data = readDB();
    const salt = generateSaltOrToken();
    const id = generateSaltOrToken();
    const newUser = {
      id,
      name,
      email: email.toLowerCase(),
      salt,
      passwordHash: hashPassword(passwordPlain, salt),
      onboarded: false,
      isPro: false, // Standard free tier by default, upgradable on the pricing screen
      permissions: {
        location: false,
        contacts: false,
        calendar: false,
      },
    };
    data.users.push(newUser);
    // add default settings
    data.settings.push({
      userId: id,
      quietHoursEnabled: true,
      quietHoursStart: '22:00',
      quietHoursEnd: '07:00',
      contactTriggersEnabled: true,
    });
    // add default locations
    data.locations.push(
      { id: generateSaltOrToken(), userId: id, name: 'Home', address: '412 Maple Avenue, Brooklyn' },
      { id: generateSaltOrToken(), userId: id, name: 'The Studio', address: 'Dumbo Collective, Floor 4' }
    );
    writeDB(data);
    const { passwordHash: _, salt: __, ...userPublic } = newUser;
    return userPublic as User;
  },

  updateUser(id: string, updates: Partial<User>): User {
    const data = readDB();
    const idx = data.users.findIndex(u => u.id === id);
    if (idx === -1) throw new Error('User not found');
    data.users[idx] = { ...data.users[idx], ...updates };
    writeDB(data);
    const { passwordHash: _, salt: __, ...userPublic } = data.users[idx];
    return userPublic as User;
  },

  // Memories
  getMemories(userId: string): Memory[] {
    const data = readDB();
    return data.memories.filter(m => m.userId === userId);
  },

  getMemoryById(id: string): Memory | null {
    const data = readDB();
    return data.memories.find(m => m.id === id) || null;
  },

  addMemory(userId: string, memory: Omit<Memory, 'id' | 'userId' | 'createdAt'>): Memory {
    const data = readDB();
    const newMemory: Memory = {
      ...memory,
      id: generateSaltOrToken(),
      userId,
      createdAt: new Date().toISOString(),
    };
    data.memories.unshift(newMemory);
    writeDB(data);
    return newMemory;
  },

  updateMemory(id: string, updates: Partial<Omit<Memory, 'id' | 'userId' | 'createdAt'>>): Memory {
    const data = readDB();
    const idx = data.memories.findIndex(m => m.id === id);
    if (idx === -1) throw new Error('Memory not found');
    data.memories[idx] = { ...data.memories[idx], ...updates };
    writeDB(data);
    return data.memories[idx];
  },

  deleteMemory(id: string): boolean {
    const data = readDB();
    const lengthBefore = data.memories.length;
    data.memories = data.memories.filter(m => m.id !== id);
    if (data.memories.length !== lengthBefore) {
      writeDB(data);
      return true;
    }
    return false;
  },

  clearLearnedContext(userId: string): void {
    const data = readDB();
    // Reset to initial set of memories or clear them
    data.memories = data.memories.filter(m => m.userId !== userId);
    writeDB(data);
  },

  // Settings
  getSettings(userId: string): UserSettings {
    const data = readDB();
    let found = data.settings.find(s => s.userId === userId);
    if (!found) {
      found = {
        userId,
        quietHoursEnabled: true,
        quietHoursStart: '22:00',
        quietHoursEnd: '07:00',
        contactTriggersEnabled: true,
      };
      data.settings.push(found);
      writeDB(data);
    }
    return found;
  },

  saveSettings(userId: string, settings: Omit<UserSettings, 'userId'>): UserSettings {
    const data = readDB();
    const idx = data.settings.findIndex(s => s.userId === userId);
    const newSettings = { ...settings, userId };
    if (idx === -1) {
      data.settings.push(newSettings);
    } else {
      data.settings[idx] = newSettings;
    }
    writeDB(data);
    return newSettings;
  },

  // Locations
  getLocations(userId: string): SavedLocation[] {
    const data = readDB();
    return data.locations.filter(l => l.userId === userId);
  },

  addLocation(userId: string, name: string, address: string): SavedLocation {
    const data = readDB();
    const newLoc: SavedLocation = {
      id: generateSaltOrToken(),
      userId,
      name,
      address,
    };
    data.locations.push(newLoc);
    writeDB(data);
    return newLoc;
  },

  deleteLocation(id: string): boolean {
    const data = readDB();
    const lenBefore = data.locations.length;
    data.locations = data.locations.filter(l => l.id !== id);
    if (data.locations.length !== lenBefore) {
      writeDB(data);
      return true;
    }
    return false;
  },
};
