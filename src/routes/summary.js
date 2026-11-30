import { Router } from 'express';
import { SummaryService } from '../services/SummaryService.js'

/**
 * Creates the route for /api/summary.
 *
 * @param {import('../services/SummaryService.js').SummaryService} summaryService
 * @returns {Router}
 */
// TODO: Remove this line once summaryService is used below.
export function summaryRoutes(summaryService) {
  const router = Router();

  // TODO: Respond with the totals from summaryService.getSummary() (200):
  //       { salary, basic, extra, total, savings }

  router.get('/', (req, res) => {
    const summary = summaryService.getSummary();
    res.json(summary);
  })

  router.get('/', (req, res) => {
    res.status(501).json({ error: 'GET /api/summary is not implemented yet' });
  });

  return router;
}