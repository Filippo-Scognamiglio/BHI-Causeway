import { Router } from 'express';
import { User, UserPersona, IndustryPracticeArea } from '../types/index.js';

const router = Router();

// Store user preferences (in production, this would be in a database)
const userPreferences = new Map<string, User>();

router.post('/preferences', (req, res) => {
  const { persona, industryPracticeArea, functionalPracticeArea } = req.body;
  
  const userId = req.body.userId || `user-${Date.now()}`;
  
  const user: User = {
    id: userId,
    persona: persona as UserPersona,
    industryPracticeArea: industryPracticeArea as IndustryPracticeArea,
    functionalPracticeArea,
  };
  
  userPreferences.set(userId, user);
  
  res.json({ success: true, user });
});

router.get('/preferences/:userId', (req, res) => {
  const user = userPreferences.get(req.params.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

export { router as userRoutes };

