export type UserPersona = 'CCO' | 'GPAL' | 'RPAL' | 'CaseTeamLeader' | 'CaseTeamMember';

export type IndustryPracticeArea = 
  | 'Consumer'
  | 'Healthcare'
  | 'FinancialInstitutions'
  | 'Insurance'
  | 'TechnologyMediaTelco'
  | 'IndustrialGoods'
  | 'PrincipalInvestorsPrivateEquity'
  | 'TravelCitiesInfrastructure'
  | 'PublicSector'
  | 'Energy';

export type FunctionalPracticeArea = string; // To be defined based on requirements

export type ContentDimension = 
  | 'SeatAtTable'
  | 'CommercialDevelopment'
  | 'ThoughtLeadership'
  | 'ClientInsight';

export interface User {
  id: string;
  persona: UserPersona;
  industryPracticeArea?: IndustryPracticeArea;
  functionalPracticeArea?: FunctionalPracticeArea;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  date: string;
  source: string;
  url: string;
  dimensions: ContentDimension[];
  practiceAreas: IndustryPracticeArea[];
  summary: string;
  tags: string[];
}

export interface Expert {
  id: string;
  name: string;
  title: string;
  email: string;
  type: 'InsightLeader' | 'BHIFellow';
  expertise: string[];
  practiceAreas: IndustryPracticeArea[];
  recentEngagements: Engagement[];
  bio: string;
}

export interface Engagement {
  id: string;
  clientName: string;
  date: string;
  topic: string;
  description: string;
  expertId: string;
}

export interface ContentFilter {
  persona?: UserPersona;
  industryPracticeArea?: IndustryPracticeArea;
  functionalPracticeArea?: FunctionalPracticeArea;
  dimension?: ContentDimension;
}

