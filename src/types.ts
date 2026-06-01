/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  phoneNumber: string;
  nickname: string;
  avatarUrl: string;
}

export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'hamster' | 'other';
  breed: string;
  ageYears: number;
  ageMonths: number;
  weight: number; // in kg
  gender: 'male' | 'female' | 'neutered-male' | 'spayed-female';
  allergies?: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
  // Custom metadata for rich medical UI layout elements
  medicalData?: {
    symptomSeverity?: 'info' | 'warning' | 'critical';
    triageRecommendation?: string; // e.g. "立即就医", "密切观察", "居家护理"
    careSteps?: string[];
    possibleCauses?: string[];
  };
}

export interface ChatSession {
  id: string;
  title: string;
  petId?: string; // Associated pet profile context
  messages: Message[];
  createdAt: string;
}
