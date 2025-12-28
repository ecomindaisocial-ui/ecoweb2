// Fix: Import React to resolve 'Cannot find namespace React' error when using React.ReactNode
import React from 'react';

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'Use Case' | 'Focus Area';
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  email: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}