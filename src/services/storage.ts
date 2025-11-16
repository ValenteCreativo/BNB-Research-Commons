import { Grant, IPRecord, Treasury, Contribution } from '../types';

/**
 * In-memory storage service
 * In production, this would use a real database
 */
class StorageService {
  private grants: Map<number, Grant> = new Map();
  private ipRecords: Map<string, IPRecord> = new Map();
  private treasury: Treasury = {
    balance: 0,
    contributions: []
  };
  private grantCounter = 0;

  // Grants
  createGrant(grant: Omit<Grant, 'id' | 'createdAt'>): Grant {
    const id = this.grantCounter++;
    const newGrant: Grant = {
      ...grant,
      id,
      createdAt: Date.now()
    };
    this.grants.set(id, newGrant);
    return newGrant;
  }

  getGrant(id: number): Grant | undefined {
    return this.grants.get(id);
  }

  getAllGrants(): Grant[] {
    return Array.from(this.grants.values());
  }

  updateGrant(id: number, updates: Partial<Grant>): Grant | undefined {
    const grant = this.grants.get(id);
    if (!grant) return undefined;

    const updated = { ...grant, ...updates };
    this.grants.set(id, updated);
    return updated;
  }

  // IP Registry
  recordIP(record: IPRecord): void {
    this.ipRecords.set(record.hash, record);
  }

  getIPRecord(hash: string): IPRecord | undefined {
    return this.ipRecords.get(hash);
  }

  verifyIP(hash: string): boolean {
    return this.ipRecords.has(hash);
  }

  // Treasury
  addContribution(contribution: Contribution): void {
    this.treasury.balance += contribution.amount;
    this.treasury.contributions.push(contribution);
  }

  getTreasury(): Treasury {
    return { ...this.treasury };
  }

  deductFromTreasury(amount: number): boolean {
    if (this.treasury.balance < amount) return false;
    this.treasury.balance -= amount;
    return true;
  }

  // Utility
  reset(): void {
    this.grants.clear();
    this.ipRecords.clear();
    this.treasury = { balance: 0, contributions: [] };
    this.grantCounter = 0;
  }
}

export const storage = new StorageService();
