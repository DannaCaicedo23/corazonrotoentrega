import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { HeartCrack, Mail, Lock, User as UserIcon, Phone, UserPlus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { useAuth } from '../context/AuthContext';

export function Register() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setSubmitting(true);
    const result = await register(formData.name, formData.email, formData.phone, formData.password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error ?? 'No fue posible crear tu cuenta');
    }

    setSubmitting(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center sm:mb-8">
          <HeartCrack className="mx-auto mb-4 h-14 w-14 animate-pulse text-red-600 sm:h-16 sm:w-16" />
          <h1 className="mb-2 text-3xl font-bold text-red-500 sm:text-4xl">
            Registrarse
          </h1>
          <p className="text-sm text-gray-400 sm:text-base">
            Únete a nuestra comunidad del desamor
          </p>
        </div>

        <Card className="border-red-900/50 bg-black/60 p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div>
              <Label htmlFor="name" className="mb-2 flex items-center gap-2 text-gray-300">
                <UserIcon className="h-4 w-4" />
                Nombre completo
              </Label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="bg-black/40 text-white"
                placeholder="Juan Pérez"
              />
            </div>

            <div>
              <Label htmlFor="email" className="mb-2 flex items-center gap-2 text-gray-300">
                <Mail className="h-4 w-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="bg-black/40 text-white"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="mb-2 flex items-center gap-2 text-gray-300">
                <Phone className="h-4 w-4" />
                Teléfono
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="bg-black/40 text-white"
                placeholder="+57 300 123 4567"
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
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="bg-black/40 text-white"
                placeholder="••••••••"
              />
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="mb-2 flex items-center gap-2 text-gray-300">
                <Lock className="h-4 w-4" />
                Confirmar contraseña
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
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
              <UserPlus className="mr-2 h-5 w-5" />
              {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              ¿Ya tienes cuenta?{' '}
              <Link to="/login" className="font-medium text-red-400 hover:text-red-300">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
