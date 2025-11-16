import { Router, Request, Response } from 'express';
import { storage } from '../services/storage';

const router = Router();

/**
 * POST /api/contribute
 * Add contribution to treasury
 */
router.post('/contribute', async (req: Request, res: Response) => {
  try {
    const { contributor, amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount required' });
    }

    const contribution = {
      contributor: contributor || 'anonymous',
      amount,
      timestamp: Date.now()
    };

    storage.addContribution(contribution);

    const treasury = storage.getTreasury();

    res.json({
      success: true,
      contribution,
      newBalance: treasury.balance,
      message: 'Contribution received'
    });
  } catch (error) {
    res.status(500).json({ error: 'Contribution failed' });
  }
});

/**
 * GET /api/treasury
 * Get treasury balance and stats
 */
router.get('/treasury', async (req: Request, res: Response) => {
  try {
    const treasury = storage.getTreasury();

    res.json({
      balance: treasury.balance,
      contributionCount: treasury.contributions.length,
      recentContributions: treasury.contributions.slice(-10).reverse()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch treasury' });
  }
});

/**
 * GET /api/treasury/contributions
 * Get all contributions history
 */
router.get('/treasury/contributions', async (req: Request, res: Response) => {
  try {
    const treasury = storage.getTreasury();

    res.json({
      contributions: treasury.contributions.reverse(),
      total: treasury.balance
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contributions' });
  }
});

export default router;
