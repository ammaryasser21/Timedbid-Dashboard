// src/types/index.ts

// --- Auction Data Types ---
export interface Bidder {
    name: string;
    amount: number;
    isHighest: boolean;
  }
  
  export interface Auction {
    id: number;
    title: string;
    description: string;
    category: 'electronics' | 'jewelry' | 'cars' | 'art' | 'other';
    status: 'active' | 'upcoming' | 'ended';
    startPrice: number;
    currentPrice: number | null;
    endDate: string; // ISO Date String
    gregorianStartDate: string;
    hijriStartDate: string;
    images: string[];
    showCountdown: boolean;
    bidders: Bidder[];
  }
  
  
  // --- User Data Types ---
  export interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: 'admin' | 'bidder' | 'seller';
    status: 'active' | 'inactive';
    registrationDate: string; // ISO Date String
    lastActivity: string; // ISO Date String
    totalBids: number;
    totalSpent: number;
  }
  
  
  // --- Dashboard Data Types ---
  export interface StatCard {
    name: string;
    value: number;
    change: number;
  }
  
  export interface RevenueDataPoint {
    month: string;
    revenue: number;
  }
  
  export interface AuctionStatus {
    name: 'جاري الآن' | 'قريباً' | 'انتهى' | 'مُلغى';
    value: number;
  }
  
  export interface RecentActivity {
    type: 'bid' | 'user' | 'auction';
    description: string;
    time: string;
    amount?: number;
  }
  
  
  // --- Analytics Data Types ---
  export interface OverviewStat {
    title: string;
    value: string;
    change: string;
  }
  
  export interface BidActivityPoint {
    day: string;
    bids: number;
  }
  
  export interface CategoryPerformancePoint {
    name: string;
    value: number;
  }
  
  export interface UserGrowthPoint {
    month: string;
    users: number;
    activeUsers: number;
  }