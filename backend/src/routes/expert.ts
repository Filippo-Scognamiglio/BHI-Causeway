import { Router } from 'express';
import { IndustryPracticeArea } from '../types/index.js';
import { getExperts, getExpertById, getExpertEngagements } from '../services/expertService.js';

const router = Router();

router.get('/', (req, res) => {
  const practiceArea = req.query.practiceArea as IndustryPracticeArea | undefined;
  const experts = getExperts(practiceArea);
  res.json(experts);
});

router.get('/:id', (req, res) => {
  const expert = getExpertById(req.params.id);
  if (!expert) {
    return res.status(404).json({ error: 'Expert not found' });
  }
  res.json(expert);
});

router.get('/:id/engagements', (req, res) => {
  const engagements = getExpertEngagements(req.params.id);
  res.json(engagements);
});

export { router as expertRoutes };

