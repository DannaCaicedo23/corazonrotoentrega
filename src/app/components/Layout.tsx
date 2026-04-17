import { Outlet, Link, useLocation } from 'react-router';
import { HeartCrack, Home, UtensilsCrossed, Truck, Calendar, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import { SpotifyPlayer } from './SpotifyPlayer';

export function Layout() {
  const location = useLocation();
  const { cart } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black">
      <header className="sticky top-0 z-50 border-b border-red-900/30 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-between gap-3 py-3 sm:py-4">
            <Link to="/" className="group flex min-w-0 items-center gap-3">
              <HeartCrack className="h-9 w-9 shrink-0 text-red-600 transition-colors group-hover:text-red-500 sm:h-10 sm:w-10" />
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold text-red-600 sm:text-2xl">Corazón Roto</h1>
                <p className="truncate text-[10px] text-gray-400 sm:text-xs">Restaurante del Desamor</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <Link
                to="/"
                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                  isActive('/')
                    ? 'bg-red-900/50 text-red-400'
                    : 'text-gray-300 hover:bg-red-900/20 hover:text-red-400'
                }`}
              >
                <Home className="h-5 w-5" />
                <span>Inicio</span>
              </Link>
              <Link
                to="/menu"
                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                  isActive('/menu')
                    ? 'bg-red-900/50 text-red-400'
                    : 'text-gray-300 hover:bg-red-900/20 hover:text-red-400'
                }`}
              >
                <UtensilsCrossed className="h-5 w-5" />
                <span>Menú</span>
              </Link>
              <Link
                to="/delivery"
                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                  isActive('/delivery')
                    ? 'bg-red-900/50 text-red-400'
                    : 'text-gray-300 hover:bg-red-900/20 hover:text-red-400'
                }`}
              >
                <Truck className="h-5 w-5" />
                <span>Pedidos</span>
                {cartCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link
                to="/reservations"
                className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                  isActive('/reservations')
                    ? 'bg-red-900/50 text-red-400'
                    : 'text-gray-300 hover:bg-red-900/20 hover:text-red-400'
                }`}
              >
                <Calendar className="h-5 w-5" />
                <span>Reservas</span>
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                      isActive('/profile')
                        ? 'bg-red-900/50 text-red-400'
                        : 'text-gray-300 hover:bg-red-900/20 hover:text-red-400'
                    }`}
                  >
                    <User className="h-5 w-5" />
                    <span>{user?.name}</span>
                  </Link>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="border-red-500 font-semibold text-red-400 hover:border-red-400 hover:bg-red-950/50"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Salir
                  </Button>
                </>
              ) : (
                <div className="flex gap-3">
                  <Link to="/login">
                    <Button variant="outline" className="border-red-500 font-semibold text-red-400 hover:border-red-400 hover:bg-red-950/50">
                      Iniciar sesión
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button className="bg-red-600 text-white shadow-lg shadow-red-600/30 hover:bg-red-700">
                      <User className="mr-2 h-4 w-4" />
                      Registrarse
                    </Button>
                  </Link>
                </div>
              )}
            </nav>

            <nav className="flex items-center gap-1 sm:gap-2 md:hidden">
              <Link
                to="/"
                className={`rounded-lg p-2 ${
                  isActive('/') ? 'bg-red-900/50 text-red-400' : 'text-gray-300'
                }`}
              >
                <Home className="h-5 w-5 sm:h-6 sm:w-6" />
              </Link>
              <Link
                to="/menu"
                className={`rounded-lg p-2 ${
                  isActive('/menu') ? 'bg-red-900/50 text-red-400' : 'text-gray-300'
                }`}
              >
                <UtensilsCrossed className="h-5 w-5 sm:h-6 sm:w-6" />
              </Link>
              <Link
                to="/delivery"
                className={`relative rounded-lg p-2 ${
                  isActive('/delivery') ? 'bg-red-900/50 text-red-400' : 'text-gray-300'
                }`}
              >
                <Truck className="h-5 w-5 sm:h-6 sm:w-6" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] text-white sm:h-5 sm:w-5 sm:text-xs">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link
                to="/reservations"
                className={`rounded-lg p-2 ${
                  isActive('/reservations') ? 'bg-red-900/50 text-red-400' : 'text-gray-300'
                }`}
              >
                <Calendar className="h-5 w-5 sm:h-6 sm:w-6" />
              </Link>
              <Link
                to={isAuthenticated ? '/profile' : '/login'}
                className={`rounded-lg p-2 ${
                  isActive('/profile') ? 'bg-red-900/50 text-red-400' : 'text-gray-300'
                }`}
              >
                <User className="h-5 w-5 sm:h-6 sm:w-6" />
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="pb-24 sm:pb-28">
        <Outlet />
      </main>

      <footer className="mt-12 border-t border-red-900/30 bg-black/70 py-8 sm:mt-16">
        <div className="container mx-auto px-4 text-center">
          <HeartCrack className="mx-auto mb-3 h-8 w-8 text-red-600" />
          <p className="mb-2 text-gray-400">
            "El amor se va, pero el buen sabor queda..."
          </p>
          <p className="text-sm text-gray-500">
            © 2026 Corazón Roto. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <SpotifyPlayer />
    </div>
  );
}
