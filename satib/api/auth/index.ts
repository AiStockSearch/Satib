export { authApi, createAuthApi } from '@/api/auth/authApi';
export * from '@/api/auth/auth.types';
export * from '@/api/auth/authEndpoints';
export {
  useConfirmSmsLoginMutation,
  useLoginByPasswordMutation,
  useLogoutMutation,
  useStartSmsLoginMutation,
} from '@/api/auth/useAuthMutations';

