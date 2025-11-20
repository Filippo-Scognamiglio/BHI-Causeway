import axios from 'axios';
import { User, Publication, Expert, Engagement, ContentDimension, IndustryPracticeArea } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userApi = {
  savePreferences: (user: Partial<User>) => 
    api.post('/users/preferences', user).then(res => res.data),
  
  getPreferences: (userId: string) => 
    api.get(`/users/preferences/${userId}`).then(res => res.data),
};

export const contentApi = {
  getFilteredContent: (filter: {
    persona?: string;
    industryPracticeArea?: IndustryPracticeArea;
    functionalPracticeArea?: string;
    dimension?: ContentDimension;
  }) => 
    api.post('/content/filtered', filter).then(res => res.data),
  
  getContentByDimension: (dimension: ContentDimension, filter?: any) => 
    api.get(`/content/dimensions/${dimension}`, { params: filter }).then(res => res.data),
};

export const expertApi = {
  getExperts: (practiceArea?: IndustryPracticeArea) => 
    api.get('/experts', { params: { practiceArea } }).then(res => res.data),
  
  getExpert: (id: string) => 
    api.get(`/experts/${id}`).then(res => res.data),
  
  getExpertEngagements: (id: string) => 
    api.get(`/experts/${id}/engagements`).then(res => res.data),
};

export const researchApi = {
  submitResearch: (data: { name: string; email: string; researchTopic: string; description: string }) => 
    api.post('/research/submit', data).then(res => res.data),
  
  queryAgent: (query: string, context?: any) => 
    api.post('/research/query', { query, context }).then(res => res.data),
};

