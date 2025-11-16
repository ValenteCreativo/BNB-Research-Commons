import { Router, Request, Response } from 'express';
import { computeHash, hashToBytes32 } from '../utils/hash';
import { storage } from '../services/storage';

const router = Router();

/**
 * POST /api/register-ip
 * Register intellectual property with hash
 */
router.post('/register-ip', async (req: Request, res: Response) => {
  try {
    const { content, description } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content required' });
    }

    // Compute hash
    const hash = computeHash(content);
    const bytes32Hash = hashToBytes32(hash);

    // Check if already registered
    if (storage.verifyIP(hash)) {
      return res.status(409).json({
        error: 'IP already registered',
        hash: bytes32Hash
      });
    }

    // Register IP
    const record = {
      hash,
      owner: req.body.owner || 'anonymous',
      timestamp: Date.now(),
      description
    };

    storage.recordIP(record);

    res.json({
      success: true,
      hash: bytes32Hash,
      timestamp: record.timestamp,
      message: 'IP registered successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

/**
 * POST /api/verify-ip
 * Verify if IP hash is registered
 */
router.post('/verify-ip', async (req: Request, res: Response) => {
  try {
    const { hash } = req.body;

    if (!hash) {
      return res.status(400).json({ error: 'Hash required' });
    }

    const cleanHash = hash.replace('0x', '');
    const record = storage.getIPRecord(cleanHash);

    if (!record) {
      return res.json({
        registered: false,
        message: 'IP not found in registry'
      });
    }

    res.json({
      registered: true,
      owner: record.owner,
      timestamp: record.timestamp,
      description: record.description
    });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

/**
 * GET /api/ip/:hash
 * Get IP record details
 */
router.get('/ip/:hash', async (req: Request, res: Response) => {
  try {
    const hash = req.params.hash.replace('0x', '');
    const record = storage.getIPRecord(hash);

    if (!record) {
      return res.status(404).json({ error: 'IP record not found' });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch IP record' });
  }
});

export default router;
