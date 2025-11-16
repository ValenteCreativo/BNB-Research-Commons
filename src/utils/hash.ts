import crypto from 'crypto';

/**
 * Compute SHA-256 hash of content
 */
export function computeHash(content: string): string {
  return crypto.createHash('sha256').update(content).digest('hex');
}

/**
 * Convert hex hash to bytes32 format for Solidity
 */
export function hashToBytes32(hash: string): string {
  return '0x' + hash;
}

/**
 * Verify content against hash
 */
export function verifyHash(content: string, hash: string): boolean {
  const computed = computeHash(content);
  return computed === hash.replace('0x', '');
}
