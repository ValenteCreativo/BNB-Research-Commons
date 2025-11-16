import { Router, Request, Response } from 'express';
import { storage } from '../services/storage';
import { Grant } from '../types';

const router = Router();

/**
 * POST /api/apply-grant
 * Apply for a research grant
 */
router.post('/apply-grant', async (req: Request, res: Response) => {
  try {
    const { researcher, totalAmount, milestoneDescriptions, milestoneAmounts } = req.body;

    // Validation
    if (!researcher || !totalAmount || !milestoneDescriptions || !milestoneAmounts) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (milestoneDescriptions.length === 0) {
      return res.status(400).json({ error: 'At least one milestone required' });
    }

    if (milestoneDescriptions.length !== milestoneAmounts.length) {
      return res.status(400).json({ error: 'Milestone descriptions and amounts must match' });
    }

    // Verify amounts sum to total
    const sum = milestoneAmounts.reduce((acc: number, val: number) => acc + val, 0);
    if (sum !== totalAmount) {
      return res.status(400).json({
        error: 'Milestone amounts must sum to total amount',
        expected: totalAmount,
        actual: sum
      });
    }

    // Create milestones
    const milestones = milestoneDescriptions.map((desc: string, i: number) => ({
      description: desc,
      completed: false,
      amount: milestoneAmounts[i]
    }));

    // Create grant
    const grant = storage.createGrant({
      researcher,
      totalAmount,
      releasedAmount: 0,
      milestones,
      isFunded: false
    });

    res.json({
      success: true,
      grantId: grant.id,
      grant,
      message: 'Grant application submitted'
    });
  } catch (error) {
    res.status(500).json({ error: 'Grant application failed' });
  }
});

/**
 * GET /api/grant/:id
 * Get grant details
 */
router.get('/grant/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const grant = storage.getGrant(id);

    if (!grant) {
      return res.status(404).json({ error: 'Grant not found' });
    }

    res.json(grant);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch grant' });
  }
});

/**
 * GET /api/grants
 * Get all grants
 */
router.get('/grants', async (req: Request, res: Response) => {
  try {
    const grants = storage.getAllGrants();

    res.json({
      grants,
      count: grants.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch grants' });
  }
});

/**
 * POST /api/fund-grant/:id
 * Fund a grant from treasury
 */
router.post('/fund-grant/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const grant = storage.getGrant(id);

    if (!grant) {
      return res.status(404).json({ error: 'Grant not found' });
    }

    if (grant.isFunded) {
      return res.status(400).json({ error: 'Grant already funded' });
    }

    const treasury = storage.getTreasury();
    if (treasury.balance < grant.totalAmount) {
      return res.status(400).json({
        error: 'Insufficient treasury balance',
        required: grant.totalAmount,
        available: treasury.balance
      });
    }

    // Deduct from treasury and mark as funded
    storage.deductFromTreasury(grant.totalAmount);
    const updated = storage.updateGrant(id, { isFunded: true });

    res.json({
      success: true,
      grant: updated,
      message: 'Grant funded successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Grant funding failed' });
  }
});

export default router;
