import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api/auth/authApi';
import type { LoginByPasswordDto, LoginBySmsDto, RegisterSmsConfirmDto, RegDto, StartSmsLoginDto } from '@/api/auth/auth.types';
import { tokenManager } from '@/core/auth/TokenManager';

export function useStartSmsLoginMutation() {
  return useMutation({
    mutationFn: (input: StartSmsLoginDto) => authApi.startSmsLogin(input),
  });
}

export function useConfirmSmsLoginMutation() {
  return useMutation({
    mutationFn: async (input: LoginBySmsDto) => {
      const result = await authApi.confirmSmsLogin(input);
      await tokenManager.setTokens(result.tokens);
      await tokenManager.setAuthSessionRealm('site');
      return result;
    },
  });
}

export function useRegisterSmsStartMutation() {
  return useMutation({
    mutationFn: (input: RegDto) => authApi.register(input),
  });
}

export function useConfirmRegisterSmsMutation() {
  return useMutation({
    mutationFn: async (input: RegisterSmsConfirmDto) => {
      const result = await authApi.confirmRegisterSms(input);
      await tokenManager.setTokens(result.tokens);
      await tokenManager.setAuthSessionRealm('site');
      return result;
    },
  });
}

export function useLoginByPasswordMutation() {
  return useMutation({
    mutationFn: async (input: LoginByPasswordDto) => {
      const result = await authApi.loginByPassword(input);
      await tokenManager.setTokens(result.tokens);
      await tokenManager.setAuthSessionRealm('site');
      return result;
    },
  });
}

export function useLogoutMutation() {
  return useMutation({
    mutationFn: async () => {
      await authApi.logout(tokenManager.getAuthSessionRealm());
      await tokenManager.clearTokens('logout');
    },
  });
}

