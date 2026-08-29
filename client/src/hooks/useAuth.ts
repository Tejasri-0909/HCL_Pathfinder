import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/authStore';

export const useAuth = () => {
  const { user, accessToken, isAuthenticated, isLoading, setAuth, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (res) => {
      const payload = res?.data || res;
      const user = payload?.user;
      const token = payload?.accessToken || payload?.token;
      if (user && token) {
        setAuth(user, token);
        const target = user.isOnboarded === false ? '/onboarding' : '/dashboard';
        navigate(target, { replace: true });
      } else {
        throw new Error('Authentication response missing user or token');
      }
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (res) => {
      const payload = res?.data || res;
      const user = payload?.user;
      const token = payload?.accessToken || payload?.token;
      if (user && token) {
        setAuth(user, token);
        navigate('/onboarding', { replace: true });
      } else {
        throw new Error('Registration response missing user or token');
      }
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSettled: () => {
      clearAuth();
      navigate('/login', { replace: true });
    },
  });

  return {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  };
};
