import { Link } from 'react-router';
import { HeartCrack, UtensilsCrossed, Truck, Calendar } from 'lucide-react';
import { Button } from './ui/button';

export function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-4 py-16 sm:min-h-[600px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1514436598301-27a65f40469f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9rZW4lMjBoZWFydCUyMGNhbmRsZSUyMGRhcmslMjByb21hbnRpY3xlbnwxfHx8fDE3NzUwNzA0MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-red-950/60 to-black/90" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <HeartCrack className="mx-auto mb-5 h-14 w-14 animate-pulse text-red-600 sm:mb-6 sm:h-20 sm:w-20" />
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl md:text-7xl">
            Corazón Roto
          </h1>
          <p className="mb-8 text-base italic text-red-400 sm:text-xl md:text-2xl">
            "Donde cada plato cuenta una historia de amor perdido"
          </p>
          <div className="mx-auto flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
            <Link to="/menu" className="w-full sm:w-auto">
              <Button className="w-full px-6 py-5 text-base text-white shadow-lg shadow-red-600/30 hover:bg-red-700 sm:px-8 sm:py-6 sm:text-lg">
                Ver Menú Completo
              </Button>
            </Link>
            <Link to="/reservations" className="w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full border-red-500 px-6 py-5 text-base font-semibold text-red-400 hover:border-red-400 hover:bg-red-950/50 sm:px-8 sm:py-6 sm:text-lg"
              >
                Hacer una Reserva
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-red-500 sm:mb-12 sm:text-3xl md:text-4xl">
            Sana tu corazón con cada bocado
          </h2>

          <div className="grid gap-5 md:grid-cols-3 md:gap-8">
            <Link to="/menu" className="group">
              <div className="rounded-lg border border-red-900/30 bg-black/40 p-6 transition-all hover:border-red-700/50 hover:bg-red-950/30 sm:p-8">
                <UtensilsCrossed className="mb-4 h-10 w-10 text-red-600 transition-transform group-hover:scale-110 sm:h-12 sm:w-12" />
                <h3 className="mb-3 text-lg font-bold text-red-400 sm:text-xl">
                  Menú del Despecho
                </h3>
                <p className="text-sm text-gray-400 sm:text-base">
                  Platos con nombres de desamor que te harán olvidar tus penas. Cada receta preparada con lágrimas de cocodrilo y amor perdido.
                </p>
              </div>
            </Link>

            <Link to="/delivery" className="group">
              <div className="rounded-lg border border-red-900/30 bg-black/40 p-6 transition-all hover:border-red-700/50 hover:bg-red-950/30 sm:p-8">
                <Truck className="mb-4 h-10 w-10 text-red-600 transition-transform group-hover:scale-110 sm:h-12 sm:w-12" />
                <h3 className="mb-3 text-lg font-bold text-red-400 sm:text-xl">
                  Pedidos a Domicilio
                </h3>
                <p className="text-sm text-gray-400 sm:text-base">
                  Recibe tu comida de despecho en la comodidad de tu cama. Perfecta para esos días donde no quieres salir.
                </p>
              </div>
            </Link>

            <Link to="/reservations" className="group">
              <div className="rounded-lg border border-red-900/30 bg-black/40 p-6 transition-all hover:border-red-700/50 hover:bg-red-950/30 sm:p-8">
                <Calendar className="mb-4 h-10 w-10 text-red-600 transition-transform group-hover:scale-110 sm:h-12 sm:w-12" />
                <h3 className="mb-3 text-lg font-bold text-red-400 sm:text-xl">
                  Reservas Especiales
                </h3>
                <p className="text-sm text-gray-400 sm:text-base">
                  Reserva tu mesa en nuestro ambiente íntimo. Ideal para llorar en público sin ser juzgado.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-black/30 px-4 py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl text-center">
          <HeartCrack className="mx-auto mb-5 h-12 w-12 text-red-600 opacity-50 sm:mb-6 sm:h-16 sm:w-16" />
          <blockquote className="mb-4 text-xl italic text-gray-300 sm:text-2xl md:text-3xl">
            "El amor duele, pero nuestra comida sana"
          </blockquote>
          <p className="text-red-400">- Chef del Desamor</p>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-2xl font-bold text-red-500 sm:text-3xl md:text-4xl">
            ¿Listo para sanar tu corazón?
          </h2>
          <p className="mb-8 text-base text-gray-400 sm:text-xl">
            Explora nuestro menú y descubre los platos más emotivos de la ciudad
          </p>
          <Link to="/menu" className="inline-block w-full sm:w-auto">
            <Button className="w-full px-8 py-5 text-base text-white hover:bg-red-700 sm:w-auto sm:px-10 sm:py-6 sm:text-lg">
              Explorar Menú Completo
              <HeartCrack className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
