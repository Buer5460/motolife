
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  role: UserRole;
  balance: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  ownerId: string;
  ownerName: string;
  createdAt: string;
  contact: string;
  views: number;
}

export interface Comment {
  id: string;
  productId: string;
  userId: string;
  username: string;
  content: string;
  createdAt: string;
}

export interface ForumModule {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedBy: string;
}

export interface ForumPost {
  id: string;
  moduleId: string;
  userId: string;
  username: string;
  title: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participantNames: { [userId: string]: string };
  lastMessage?: string;
  updatedAt: string;
  productId?: string;
  productTitle?: string;
}
