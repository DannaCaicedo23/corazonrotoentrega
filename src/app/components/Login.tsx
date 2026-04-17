import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router';
import { HeartCrack, Mail, Lock, LogIn } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const result = await login(email, password);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error ?? 'No fue posible iniciar sesión');
    }

    setSubmitting(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center sm:mb-8">
          <HeartCrack className="mx-auto mb-4 h-14 w-14 animate-pulse text-red-600 sm:h-16 sm:w-16" />
          <h1 className="mb-2 text-3xl font-bold text-red-500 sm:text-4xl">
            Iniciar Sesión
          </h1>
          <p className="text-sm text-gray-400 sm:text-base">
            Accede a tu cuenta del desamor
          </p>
        </div>

        <Card className="border-red-900/50 bg-black/60 p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div>
              <Label htmlFor="email" className="mb-2 flex items-center gap-2 text-gray-300">
                <Mail className="h-4 w-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-black/40 text-white"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <Label htmlFor="password" className="mb-2 flex items-center gap-2 text-gray-300">
                <Lock className="h-4 w-4" />
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-black/40 text-white"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-600/50 bg-red-950/50 p-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting || isLoading}
              className="w-full py-5 text-white sm:py-6"
            >
              <LogIn className="mr-2 h-5 w-5" />
              {submitting ? 'Ingresando...' : 'Iniciar Sesión'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              ¿No tienes cuenta?{' '}
              <Link to="/register" className="font-medium text-red-400 hover:text-red-300">
                Regístrate aquí
              </Link>
            </p>
          </div>

          <div className="mt-6 border-t border-red-900/30 pt-5 sm:mt-8 sm:pt-6">
            <p className="mb-4 text-center text-sm text-gray-400">
              Cuentas de prueba:
            </p>
            <div className="space-y-3 text-sm">
              <div className="rounded-lg border border-red-900/30 bg-red-950/20 p-3">
                <p className="mb-1 font-bold text-red-400">Administrador</p>
                <p className="text-gray-400">Email: admin@corazonroto.com</p>
                <p className="text-gray-400">Contraseña: admin123</p>
              </div>
              <div className="rounded-lg border border-red-900/30 bg-red-950/20 p-3">
                <p className="mb-1 font-bold text-red-400">Cliente demo</p>
                <p className="text-gray-400">Email: cliente@demo.com</p>
                <p className="text-gray-400">Contraseña: cliente123</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
