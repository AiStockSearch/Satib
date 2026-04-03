import { TokenManager } from '@/core/auth/TokenManager';
import { SecureStorageAdapter } from '@/core/storage/secure';

// Runtime singleton is kept outside domain implementation to preserve layering.
export const tokenManager = new TokenManager(new SecureStorageAdapter());
