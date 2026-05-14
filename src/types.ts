import { ReactNode } from 'react';

export interface Calculator {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string;
  content: {
    intro: string;
    howTo: string[];
    formula: string;
    example: string;
    tips: string[];
    faq: { q: string; a: string }[];
  } | null;
  component?: () => ReactNode;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  count: number;
}
