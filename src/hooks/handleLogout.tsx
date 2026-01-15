import { resetAllStores } from '@/store/resetAllStores';
import { clearTokens } from '@/api/auth';
import { useAuth } from '../../App';
import { showInfo } from '@/components/ToastProvider';

const { setAuthenticated } = useAuth();

export const handleLogout = async () => {
  await clearTokens();
  resetAllStores();

  setTimeout(() => {
    setAuthenticated(false);
    showInfo('Sesión cerrada', 'Cerraste sesión correctamente');
  }, 100);
};
