import { Memory, SavedLocation, User, UserSettings } from '../types';

let authToken = localStorage.getItem('mnemo_token') || '';

export const api = {
  setToken(token: string) {
    authToken = token;
    localStorage.setItem('mnemo_token', token);
  },

  getToken() {
    return authToken;
  },

  clearToken() {
    authToken = '';
    localStorage.removeItem('mnemo_token');
  },

  async request(endpoint: string, options: RequestInit = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {}),
      ...(options.headers || {}),
    };

    const response = await fetch(endpoint, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  },

  // Auth
  async register(name: string, email: string, passwordPlain: string): Promise<{ user: User; token: string }> {
    const res = await this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password: passwordPlain }),
    });
    this.setToken(res.token);
    return res;
  },

  async login(email: string, passwordPlain: string): Promise<{ user: User; token: string }> {
    const res = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: passwordPlain }),
    });
    this.setToken(res.token);
    return res;
  },

  async thirdPartyAuth(name: string, email: string, provider: string): Promise<{ user: User; token: string }> {
    const res = await this.request('/api/auth/thirdparty', {
      method: 'POST',
      body: JSON.stringify({ name, email, provider }),
    });
    this.setToken(res.token);
    return res;
  },

  async getCurrentUser(): Promise<{ user: User } | null> {
    if (!authToken) return null;
    try {
      return await this.request('/api/auth/me');
    } catch {
      this.clearToken();
      return null;
    }
  },

  async updateOnboarding(onboarded: boolean): Promise<{ user: User }> {
    return this.request('/api/auth/update_onboarded', {
      method: 'POST',
      body: JSON.stringify({ onboarded }),
    });
  },

  async updatePermissions(permissions: User['permissions']): Promise<{ user: User }> {
    return this.request('/api/auth/permissions', {
      method: 'POST',
      body: JSON.stringify({ permissions }),
    });
  },

  async updateSubscription(isPro: boolean, planName?: string): Promise<{ user: User }> {
    return this.request('/api/auth/subscribe', {
      method: 'POST',
      body: JSON.stringify({ isPro, planName }),
    });
  },

  // Memories
  async getMemories(): Promise<{ memories: Memory[] }> {
    return this.request('/api/memories');
  },

  async addMemory(rawText: string, source: 'text' | 'voice' = 'text', triggerType = 'none', triggerDetail = ''): Promise<{ memory: Memory }> {
    return this.request('/api/memories/add', {
      method: 'POST',
      body: JSON.stringify({ rawText, source, triggerType, triggerDetail }),
    });
  },

  async completeMemory(id: string): Promise<{ memory: Memory }> {
    return this.request(`/api/memories/${id}/complete`, { method: 'POST' });
  },

  async snoozeMemory(id: string): Promise<{ memory: Memory }> {
    return this.request(`/api/memories/${id}/snooze`, { method: 'POST' });
  },

  async deleteMemory(id: string): Promise<{ success: boolean }> {
    return this.request(`/api/memories/${id}`, { method: 'DELETE' });
  },

  // Locations
  async getLocations(): Promise<{ locations: SavedLocation[] }> {
    return this.request('/api/locations');
  },

  async addLocation(name: string, address: string): Promise<{ location: SavedLocation }> {
    return this.request('/api/locations', {
      method: 'POST',
      body: JSON.stringify({ name, address }),
    });
  },

  async deleteLocation(id: string): Promise<{ success: boolean }> {
    return this.request(`/api/locations/${id}`, { method: 'DELETE' });
  },

  // Settings
  async getSettings(): Promise<{ settings: UserSettings }> {
    return this.request('/api/settings');
  },

  async saveSettings(settings: Omit<UserSettings, 'userId'>): Promise<{ settings: UserSettings }> {
    return this.request('/api/settings', {
      method: 'POST',
      body: JSON.stringify(settings),
    });
  },

  async clearContext(): Promise<{ success: boolean }> {
    return this.request('/api/settings/clear-context', { method: 'POST' });
  },

  // Chat
  async sendMessage(message: string): Promise<{ reply: string; suggestedMemory?: Memory }> {
    return this.request('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },
};
