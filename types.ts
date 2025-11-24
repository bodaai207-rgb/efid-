export enum UserRole {
  ADMIN = 'ADMIN',
  SALES = 'SALES',
  MARKETING = 'MARKETING',
  MANAGER = 'MANAGER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface SalesMember {
  id: string;
  name: string;
  salesVolume: number; // In millions
  image: string;
}

export interface Team {
  id: string;
  name: string; // e.g., "Team Islam Khaled"
  leaderName: string;
  topPerformer: SalesMember;
}

export interface MarketingItem {
  id: string;
  title: string;
  type: 'IMAGE' | 'VIDEO';
  thumbnailUrl: string;
  date: string;
  description: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'PDF' | 'DOC' | 'IMAGE';
  url: string;
  size: string;
}

export interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number }[];
  totalVotes: number;
}
