import { Router, Request, Response } from 'express';
import { storage } from '../services/storage';
import { aiService } from '../services/ai';
import { computeHash, hashToBytes32 } from '../utils/hash';

const router = Router();

/**
 * POST /api/verify-milestone
 * Verify milestone deliverable with AI
 */
router.post('/verify-milestone', async (req: Request, res: Response) => {
  try {
    const { grantId, milestoneIndex, deliverable } = req.body;

    if (grantId === undefined || milestoneIndex === undefined || !deliverable) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const grant = storage.getGrant(grantId);
    if (!grant) {
      return res.status(404).json({ error: 'Grant not found' });
    }

    if (!grant.isFunded) {
      return res.status(400).json({ error: 'Grant not funded yet' });
    }

    if (milestoneIndex >= grant.milestones.length) {
      return res.status(400).json({ error: 'Invalid milestone index' });
    }

    const milestone = grant.milestones[milestoneIndex];
    if (milestone.completed) {
      return res.status(400).json({ error: 'Milestone already completed' });
    }

    // AI verification
    const verification = await aiService.verifyDeliverable(deliverable);

    if (!verification.passed) {
      return res.json({
        success: false,
        verification,
        message: 'Deliverable did not pass AI verification'
      });
    }

    // Compute deliverable hash for IP registry
    const hash = computeHash(deliverable);
    const bytes32Hash = hashToBytes32(hash);

    res.json({
      success: true,
      verification,
      hash: bytes32Hash,
      message: 'Milestone verified - ready for release',
      nextStep: 'Call /api/release-milestone to release funds'
    });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

/**
 * POST /api/release-milestone
 * Release funds for verified milestone
 */
router.post('/release-milestone', async (req: Request, res: Response) => {
  try {
    const { grantId, milestoneIndex, deliverableHash } = req.body;

    if (grantId === undefined || milestoneIndex === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const grant = storage.getGrant(grantId);
    if (!grant) {
      return res.status(404).json({ error: 'Grant not found' });
    }

    if (!grant.isFunded) {
      return res.status(400).json({ error: 'Grant not funded' });
    }

    if (milestoneIndex >= grant.milestones.length) {
      return res.status(400).json({ error: 'Invalid milestone index' });
    }

    const milestone = grant.milestones[milestoneIndex];
    if (milestone.completed) {
      return res.status(400).json({ error: 'Milestone already released' });
    }

    // Mark milestone as completed
    milestone.completed = true;
    const newReleased = grant.releasedAmount + milestone.amount;

    const updated = storage.updateGrant(grantId, {
      milestones: grant.milestones,
      releasedAmount: newReleased
    });

    // Register deliverable hash if provided
    if (deliverableHash) {
      const cleanHash = deliverableHash.replace('0x', '');
      storage.recordIP({
        hash: cleanHash,
        owner: grant.researcher,
        timestamp: Date.now(),
        description: `Grant ${grantId} - Milestone ${milestoneIndex}`
      });
    }

    res.json({
      success: true,
      grant: updated,
      released: milestone.amount,
      totalReleased: newReleased,
      remaining: grant.totalAmount - newReleased,
      message: 'Milestone funds released'
    });
  } catch (error) {
    res.status(500).json({ error: 'Release failed' });
  }
});

/**
 * POST /api/finalize-deliverable
 * Combined verification + release + IP registration
 */
router.post('/finalize-deliverable', async (req: Request, res: Response) => {
  try {
    const { grantId, milestoneIndex, deliverable } = req.body;

    if (grantId === undefined || milestoneIndex === undefined || !deliverable) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const grant = storage.getGrant(grantId);
    if (!grant) {
      return res.status(404).json({ error: 'Grant not found' });
    }

    if (!grant.isFunded) {
      return res.status(400).json({ error: 'Grant not funded' });
    }

    if (milestoneIndex >= grant.milestones.length) {
      return res.status(400).json({ error: 'Invalid milestone index' });
    }

    const milestone = grant.milestones[milestoneIndex];
    if (milestone.completed) {
      return res.status(400).json({ error: 'Milestone already completed' });
    }

    // Step 1: AI verification
    const verification = await aiService.verifyDeliverable(deliverable);
    if (!verification.passed) {
      return res.json({
        success: false,
        verification,
        message: 'Deliverable failed AI verification'
      });
    }

    // Step 2: Compute hash and register IP
    const hash = computeHash(deliverable);
    const bytes32Hash = hashToBytes32(hash);

    storage.recordIP({
      hash,
      owner: grant.researcher,
      timestamp: Date.now(),
      description: `Grant ${grantId} - Milestone ${milestoneIndex}: ${milestone.description}`
    });

    // Step 3: Release funds
    milestone.completed = true;
    const newReleased = grant.releasedAmount + milestone.amount;

    const updated = storage.updateGrant(grantId, {
      milestones: grant.milestones,
      releasedAmount: newReleased
    });

    res.json({
      success: true,
      verification,
      ipHash: bytes32Hash,
      grant: updated,
      released: milestone.amount,
      totalReleased: newReleased,
      message: 'Deliverable verified, IP registered, and funds released'
    });
  } catch (error) {
    res.status(500).json({ error: 'Finalization failed' });
  }
});

/**
 * GET /api/grant/:id/milestones
 * Get all milestones for a grant
 */
router.get('/grant/:id/milestones', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const grant = storage.getGrant(id);

    if (!grant) {
      return res.status(404).json({ error: 'Grant not found' });
    }

    res.json({
      grantId: id,
      milestones: grant.milestones,
      totalAmount: grant.totalAmount,
      releasedAmount: grant.releasedAmount
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch milestones' });
  }
});

export default router;
