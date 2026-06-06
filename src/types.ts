/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  familyId: string | null;
}

export type StatusType = 'safe' | 'missing' | 'requires_help';

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  status: StatusType;
  lastKnownLocation: string;
  latitude?: number;
  longitude?: number;
  updatedAt: string;
}

export interface Resource {
  id: string;
  name: string;
  type: 'hospital' | 'shelter' | 'pharmacy' | 'emergency_contact';
  address: string;
  latitude: number;
  longitude: number;
  distance: number;
  status: 'operational' | 'crowded' | 'full';
  phone: string;
}

export interface DisasterAlert {
  id: string;
  type: 'flood' | 'fire' | 'earthquake' | 'hurricane' | 'blizzard';
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  time: string;
  trend: 'rising' | 'stable' | 'clearing';
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}
