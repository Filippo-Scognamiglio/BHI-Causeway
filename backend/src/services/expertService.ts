import { Expert, Engagement, IndustryPracticeArea } from '../types/index.js';

// Mock data - in production, this would come from a database
// Note: User mentioned they will provide lists of Insight Leaders and BHI Fellows
const experts: Expert[] = [
  {
    id: '1',
    name: 'Martin Reeves',
    title: 'Managing Director and Senior Partner',
    email: 'martin.reeves@bcg.com',
    type: 'InsightLeader',
    expertise: ['Strategy', 'Ecosystems', 'Sustainability'],
    practiceAreas: ['Consumer', 'TechnologyMediaTelco'],
    recentEngagements: [],
    bio: 'Martin Reeves is a leading expert in strategy and business ecosystems.',
  },
  {
    id: '2',
    name: 'Philipp Carlsson-Szlezak',
    title: 'Managing Director and Partner',
    email: 'carlsson-szlezak.philipp@bcg.com',
    type: 'InsightLeader',
    expertise: ['Macroeconomics', 'Risk Assessment'],
    practiceAreas: ['FinancialInstitutions', 'PublicSector'],
    recentEngagements: [],
    bio: 'Philipp specializes in macroeconomic analysis and risk assessment.',
  },
  {
    id: '3',
    name: 'Ulrich Pidun',
    title: 'Managing Director and Partner',
    email: 'pidun.ulrich@bcg.com',
    type: 'InsightLeader',
    expertise: ['Ecosystems', 'Strategy', 'Innovation'],
    practiceAreas: ['TechnologyMediaTelco', 'Consumer'],
    recentEngagements: [],
    bio: 'Ulrich focuses on business ecosystems and strategic innovation.',
  },
  {
    id: '4',
    name: 'David Young',
    title: 'Managing Director and Partner',
    email: 'young.david@bcg.com',
    type: 'InsightLeader',
    expertise: ['Energy Transition', 'Sustainability', 'Climate'],
    practiceAreas: ['Energy', 'PublicSector'],
    recentEngagements: [],
    bio: 'David is an expert in energy transition and climate strategy.',
  },
  {
    id: '5',
    name: 'Nikolaus Lang',
    title: 'Managing Director and Partner',
    email: 'lang.nikolaus@bcg.com',
    type: 'InsightLeader',
    expertise: ['Geopolitics', 'AI Strategy', 'Technology'],
    practiceAreas: ['TechnologyMediaTelco', 'PublicSector'],
    recentEngagements: [],
    bio: 'Nikolaus focuses on geopolitics, AI strategy, and the intersection of technology and global policy.',
  },
  {
    id: '6',
    name: 'Sagar Goel',
    title: 'Partner and Managing Director',
    email: 'goel.sagar@bcg.com',
    type: 'InsightLeader',
    expertise: ['Learning & Development', 'Talent', 'Reskilling', 'AI'],
    practiceAreas: ['TechnologyMediaTelco', 'Consumer'],
    recentEngagements: [],
    bio: 'Sagar specializes in learning and development, talent transformation, and the impact of AI on workforce development.',
  },
  {
    id: '7',
    name: 'Paul Swartz',
    title: 'Partner',
    email: 'swartz.paul@bcg.com',
    type: 'BHIFellow',
    expertise: ['Macroeconomics', 'Economic Analysis', 'Risk Assessment'],
    practiceAreas: ['FinancialInstitutions', 'PublicSector'],
    recentEngagements: [],
    bio: 'Paul is a macroeconomic expert focusing on economic trends, risk assessment, and fiscal policy analysis.',
  },
  {
    id: '8',
    name: 'Johann Harnoss',
    title: 'Partner',
    email: 'harnoss.johann@bcg.com',
    type: 'BHIFellow',
    expertise: ['Innovation', 'AI', 'Talent', 'Technology Strategy'],
    practiceAreas: ['TechnologyMediaTelco', 'Consumer'],
    recentEngagements: [],
    bio: 'Johann focuses on innovation, AI strategy, and talent development in the digital age.',
  },
  {
    id: '9',
    name: 'Adam Job',
    title: 'Partner',
    email: 'job.adam@bcg.com',
    type: 'BHIFellow',
    expertise: ['Strategy', 'Innovation', 'Transformation'],
    practiceAreas: ['Consumer', 'TechnologyMediaTelco', 'FinancialInstitutions'],
    recentEngagements: [],
    bio: 'Adam specializes in strategic transformation and innovation management.',
  },
];

const engagements: Engagement[] = [
  {
    id: '1',
    clientName: 'Fortune 500 Tech Company',
    date: '2024-10-15',
    topic: 'AI Strategy and Transformation',
    description: 'Led executive workshop on AI strategy and organizational transformation.',
    expertId: '1',
  },
  {
    id: '2',
    clientName: 'Global Financial Institution',
    date: '2024-09-20',
    topic: 'Macroeconomic Risk Assessment',
    description: 'Provided macroeconomic analysis and risk assessment for board presentation.',
    expertId: '2',
  },
];

export function getExperts(practiceArea?: IndustryPracticeArea): Expert[] {
  let filtered = experts;
  
  if (practiceArea) {
    filtered = experts.filter(expert => 
      expert.practiceAreas.includes(practiceArea)
    );
  }
  
  // Attach recent engagements
  return filtered.map(expert => ({
    ...expert,
    recentEngagements: engagements.filter(e => e.expertId === expert.id),
  }));
}

export function getExpertById(id: string): Expert | undefined {
  const expert = experts.find(e => e.id === id);
  if (!expert) return undefined;
  
  return {
    ...expert,
    recentEngagements: engagements.filter(e => e.expertId === expert.id),
  };
}

export function getExpertEngagements(expertId: string): Engagement[] {
  return engagements.filter(e => e.expertId === expertId);
}

