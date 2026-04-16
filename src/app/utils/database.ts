// Simulated database layer using localStorage

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  profilePicture?: string;
  createdAt: string;
}

export interface LostItem {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  location: string;
  dateLost: string;
  image?: string;
  contactInfo: string;
  status: 'active' | 'resolved';
  createdAt: string;
}

export interface FoundItem {
  id: string;
  userId: string;
  title: string;
  description: string;
  location: string;
  dateFound: string;
  image?: string;
  contactInfo: string;
  status: 'active' | 'resolved';
  createdAt: string;
  qrCode?: string;
}

export interface Message {
  id: string;
  itemId: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  itemId: string;
  userId: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

// Database operations
class Database {
  private getFromStorage<T>(key: string): T[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Users
  getUsers(): User[] {
    return this.getFromStorage<User>('users');
  }

  getUserById(id: string): User | undefined {
    return this.getUsers().find(user => user.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find(user => user.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const users = this.getUsers();
    const newUser: User = {
      ...user,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    this.saveToStorage('users', users);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const users = this.getUsers();
    const index = users.findIndex(user => user.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      this.saveToStorage('users', users);
      return users[index];
    }
    return undefined;
  }

  // Lost Items
  getLostItems(): LostItem[] {
    return this.getFromStorage<LostItem>('lostItems');
  }

  getLostItemById(id: string): LostItem | undefined {
    return this.getLostItems().find(item => item.id === id);
  }

  getLostItemsByUser(userId: string): LostItem[] {
    return this.getLostItems().filter(item => item.userId === userId);
  }

  createLostItem(item: Omit<LostItem, 'id' | 'createdAt'>): LostItem {
    const items = this.getLostItems();
    const newItem: LostItem = {
      ...item,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
    };
    items.push(newItem);
    this.saveToStorage('lostItems', items);
    return newItem;
  }

  updateLostItem(id: string, updates: Partial<LostItem>): LostItem | undefined {
    const items = this.getLostItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates };
      this.saveToStorage('lostItems', items);
      return items[index];
    }
    return undefined;
  }

  // Found Items
  getFoundItems(): FoundItem[] {
    return this.getFromStorage<FoundItem>('foundItems');
  }

  getFoundItemById(id: string): FoundItem | undefined {
    return this.getFoundItems().find(item => item.id === id);
  }

  getFoundItemsByUser(userId: string): FoundItem[] {
    return this.getFoundItems().filter(item => item.userId === userId);
  }

  createFoundItem(item: Omit<FoundItem, 'id' | 'createdAt'>): FoundItem {
    const items = this.getFoundItems();
    const newItem: FoundItem = {
      ...item,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
    };
    items.push(newItem);
    this.saveToStorage('foundItems', items);
    return newItem;
  }

  updateFoundItem(id: string, updates: Partial<FoundItem>): FoundItem | undefined {
    const items = this.getFoundItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates };
      this.saveToStorage('foundItems', items);
      return items[index];
    }
    return undefined;
  }

  // Messages
  getMessages(): Message[] {
    return this.getFromStorage<Message>('messages');
  }

  getMessagesByItem(itemId: string): Message[] {
    return this.getMessages().filter(msg => msg.itemId === itemId);
  }

  getConversationMessages(itemId: string, userId1: string, userId2: string): Message[] {
    return this.getMessages().filter(
      msg =>
        msg.itemId === itemId &&
        ((msg.senderId === userId1 && msg.receiverId === userId2) ||
          (msg.senderId === userId2 && msg.receiverId === userId1))
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  }

  createMessage(message: Omit<Message, 'id' | 'timestamp'>): Message {
    const messages = this.getMessages();
    const newMessage: Message = {
      ...message,
      id: this.generateId(),
      timestamp: new Date().toISOString(),
    };
    messages.push(newMessage);
    this.saveToStorage('messages', messages);
    return newMessage;
  }

  markMessagesAsRead(itemId: string, userId: string): void {
    const messages = this.getMessages();
    const updated = messages.map(msg => {
      if (msg.itemId === itemId && msg.receiverId === userId && !msg.read) {
        return { ...msg, read: true };
      }
      return msg;
    });
    this.saveToStorage('messages', updated);
  }

  getConversations(userId: string): Conversation[] {
    const messages = this.getMessages();
    const conversationMap = new Map<string, Conversation>();

    messages.forEach(msg => {
      const otherUserId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      const key = `${msg.itemId}-${otherUserId}`;
      
      const existing = conversationMap.get(key);
      const msgTime = new Date(msg.timestamp).getTime();
      
      if (!existing || new Date(existing.lastMessageTime).getTime() < msgTime) {
        const unreadCount = messages.filter(
          m => m.itemId === msg.itemId && 
               m.senderId === otherUserId && 
               m.receiverId === userId && 
               !m.read
        ).length;

        conversationMap.set(key, {
          itemId: msg.itemId,
          userId: otherUserId,
          lastMessage: msg.text,
          lastMessageTime: msg.timestamp,
          unreadCount,
        });
      }
    });

    return Array.from(conversationMap.values()).sort(
      (a, b) => new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
    );
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export const db = new Database();
