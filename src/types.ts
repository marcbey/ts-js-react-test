export type Language = 'de' | 'en';
export type Category = 'javascript' | 'typescript' | 'react';

export interface LinkResource {
  label: Record<Language, string>;
  url: string;
}

export interface InterviewQuestion {
  id: number;
  category: Category;
  question: Record<Language, string>;
  shortAnswer: Record<Language, string>;
  codeExample: string;
  deepDive: Record<Language, string>;
  links: LinkResource[];
}
