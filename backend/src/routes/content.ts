import { Router } from 'express';
import { ContentFilter, Publication, ContentDimension } from '../types/index.js';
import { getFilteredContent } from '../services/contentService.js';

const router = Router();

router.post('/filtered', (req, res) => {
  const filter: ContentFilter = req.body;
  const content = getFilteredContent(filter);
  res.json(content);
});

router.get('/dimensions/:dimension', (req, res) => {
  const dimension = req.params.dimension as ContentDimension;
  const filter: ContentFilter = {
    dimension,
    ...req.query,
  };
  const content = getFilteredContent(filter);
  res.json(content);
});

export { router as contentRoutes };

