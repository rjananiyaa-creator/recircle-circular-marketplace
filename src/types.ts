export type UserRole = 'generator' | 'collector' | 'innovator';

export type PageRoute =
  | 'home'
  | 'list-waste'
  | 'marketplace'
  | 'tracking'
  | 'innovation'
  | 'impact'
  | 'rewards';

export type MaterialType =
  | 'plastic'
  | 'paper'
  | 'ewaste'
  | 'metal'
  | 'organic'
  | 'textile';

export interface MaterialListing {
  id: string;
  title: string;
  type: MaterialType;
  qty: number;
  distance: number;
  location: string;
  pickupTime: string;
  notes: string;
  image: string;
  requested: boolean;
  isNew?: boolean;
}

export type PickupStage = 0 | 1 | 2 | 3;

export interface PickupItem {
  id: string;
  listingId?: string;
  title: string;
  type: MaterialType;
  qty: number;
  location: string;
  pickupTime: string;
  stage: PickupStage;
  updated: string;
  collectorName: string;
}

export interface InnovationProject {
  id: string;
  title: string;
  author: string;
  feedstockType: MaterialType;
  feedstockKg: number;
  summary: string;
  status: 'Prototype' | 'In Production' | 'Open Blueprint';
  likes: number;
  liked: boolean;
  image: string;
  steps: string[];
}

export interface RewardItem {
  id: string;
  partner: string;
  title: string;
  description: string;
  pointsCost: number;
  category: string;
  code: string;
  redeemed: boolean;
}
