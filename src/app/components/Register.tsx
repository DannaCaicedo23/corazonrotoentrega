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
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <HeartCrack className="w-16 h-16 text-red-600 mx-auto mb-4 animate-pulse" />
          <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-2">
            Registrarse
          </h1>
          <p className="text-gray-400">
            Únete a nuestra comunidad del desamor
          </p>
        </div>

        <Card className="bg-black/60 border-red-900/50 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-gray-300 flex items-center gap-2 mb-2">
                <UserIcon className="w-4 h-4" />
                Nombre completo
              </Label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="bg-black/40 border-red-900/30 text-white"
                placeholder="Juan Pérez"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-gray-300 flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="bg-black/40 border-red-900/30 text-white"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-gray-300 flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4" />
                Teléfono
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="bg-black/40 border-red-900/30 text-white"
                placeholder="+57 300 123 4567"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-300 flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4" />
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="bg-black/40 border-red-900/30 text-white"
                placeholder="••••••••"
              />
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="text-gray-300 flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4" />
                Confirmar contraseña
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                className="bg-black/40 border-red-900/30 text-white"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="bg-red-950/50 border border-red-600/50 rounded-lg p-3 text-red-400 text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting || isLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-6"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              ¿Ya tienes cuenta?{' '}
              <Link to="/login" className="text-red-400 hover:text-red-300 font-medium">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-gray-400 italic text-sm">
            "Un nuevo corazón roto se une a la familia..."
          </p>
        </div>
      </div>
    </div>
  );
}
