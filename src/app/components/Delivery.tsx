import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { HeartCrack, Trash2, Plus, Minus, ShoppingCart, ArrowRight, Award, Gift, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';

export function Delivery() {
  const { cart, removeFromCart, updateQuantity, getTotal, clearCart, appliedReward, clearReward, getDiscountedTotal } = useCart();
  const { user, addPoints } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });

  const deliveryFee = 24000;
  const subtotal = getTotal();
  const discountedSubtotal = getDiscountedTotal();
  const total = discountedSubtotal + deliveryFee;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    // Calculate and add points for client users (1 point per 10,000 COP)
    if (user && user.role === 'client') {
      const pointsToAdd = Math.floor(total / 10000);
      await addPoints(pointsToAdd);
      setEarnedPoints(pointsToAdd);
    }

    setShowInvoice(true);
  };

  const handleNewOrder = () => {
    setShowInvoice(false);
    setShowCheckout(false);
    setEarnedPoints(0);
    clearCart(); // This also clears the reward
    setOrderDetails({ name: '', phone: '', address: '', notes: '' });
  };

  if (showInvoice) {
    const invoiceNumber = `POS-${String(Math.floor(Math.random() * 10000)).padStart(5, '0')}`;
    const orderDate = new Date();
    const formattedDate = orderDate.toLocaleDateString('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const formattedTime = orderDate.toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    return (
      <div className="min-h-screen py-16 px-4 bg-gradient-to-br from-black via-red-950/20 to-black">
        <div className="container mx-auto max-w-md">
          <div className="bg-white text-black rounded-lg shadow-2xl overflow-hidden">
            {/* Ticket Receipt Style */}
            <div className="p-6 font-mono text-sm">
              {/* Header - Company Info */}
              <div className="text-center border-b-2 border-dashed border-gray-400 pb-4 mb-4">
                <h1 className="text-lg font-bold mb-1">CORAZÓN ROTO S.A.S.</h1>
                <p className="text-xs">900123456-7</p>
                <p className="text-xs">Calle del Olvido #404</p>
                <p className="text-xs">Bogotá - Tels: / 316123456</p>
                <p className="text-xs mt-2">Resolución DIAN 191816549/8156</p>
                <p className="text-xs">Autorizada el: 2024/01/15 :</p>
                <p className="text-xs">Prefijo POS Del: 1 Al: 1000000</p>
                <p className="text-xs font-bold">Responsable de IVA</p>
              </div>

              {/* Invoice Type and Number */}
              <div className="text-center mb-4">
                <h2 className="text-base font-bold">Factura de venta : {invoiceNumber}</h2>
              </div>

              {/* Customer Info */}
              <div className="mb-4 text-xs">
                <p>Fecha      : {formattedDate} {formattedTime}</p>
                <p>Cliente    : {orderDetails.name.toUpperCase()}</p>
                <p>C.C / NIT  : 00000000-0</p>
                <p>Dirección  : {orderDetails.address}</p>
              </div>

              {/* Items Table */}
              <div className="border-t-2 border-b-2 border-black mb-3">
                <div className="flex justify-between py-2 border-b border-gray-400">
                  <span className="font-bold">CT</span>
                  <span className="font-bold flex-1 ml-4">Descripción</span>
                  <span className="font-bold">Valor</span>
                </div>
                
                {cart.map((item) => (
                  <div key={item.id} className="py-1">
                    <div className="flex justify-between">
                      <span className="w-12">{item.quantity} 1/{item.quantity}</span>
                      <span className="flex-1">{item.name}</span>
                      <span className="w-24 text-right">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                ))}
                
                <div className="py-1">
                  <div className="flex justify-between">
                    <span className="w-12">1 1/1</span>
                    <span className="flex-1">Domicilio</span>
                    <span className="w-24 text-right">{formatPrice(deliveryFee)}</span>
                  </div>
                </div>

                {appliedReward && appliedReward.type === 'discount' && (
                  <div className="py-1">
                    <div className="flex justify-between">
                      <span className="w-12">1 1/1</span>
                      <span className="flex-1">Descuento {appliedReward.value}%</span>
                      <span className="w-24 text-right">-{formatPrice(subtotal * (appliedReward.value / 100))}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="text-right mb-4 border-b-2 border-dashed border-gray-400 pb-3">
                <p className="mb-1">SUBTOTAL: {formatPrice(subtotal + deliveryFee - (appliedReward && appliedReward.type === 'discount' ? subtotal * (appliedReward.value / 100) : 0))}</p>
                <p className="text-base font-bold">Total: {formatPrice(total)}</p>
              </div>

              {/* Payment Method */}
              <div className="text-center mb-4 border-b-2 border-dashed border-gray-400 pb-3">
                <p className="font-bold mb-1">Forma de Pago</p>
                <p>Efectivo</p>
                <p className="mt-2">Cambio: <span className="ml-20">0</span></p>
              </div>

              {/* Points Earned */}
              {user && user.role === 'client' && earnedPoints > 0 && (
                <div className="text-center mb-4 bg-yellow-50 border border-yellow-400 rounded p-2">
                  <p className="text-xs font-bold text-yellow-800">
                    ✨ ¡Ganaste {earnedPoints} puntos de lealtad!
                  </p>
                </div>
              )}

              {/* Footer */}
              <div className="text-center text-xs border-t-2 border-black pt-3">
                <p className="mb-1">Elaborado por: CORAZON_ROTO/POS</p>
                <p>www.corazonroto.com.co</p>
                <p className="mt-3 italic text-gray-600">
                  "El amor se fue, pero la buena comida llegó..."
                </p>
              </div>

              {/* Legal Info */}
              <div className="text-center text-xs mt-4 pt-3 border-t border-gray-300 text-gray-600">
                <p>Factura electrónica válida según Art. 616-1 E.T.</p>
                <p>Software autorizado por la DIAN</p>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-gradient-to-r from-red-900 to-black p-4 flex gap-3 justify-center">
              <Button
                onClick={handleNewOrder}
                className="bg-red-600 hover:bg-red-700 text-white flex-1"
              >
                Nuevo Pedido
              </Button>
              <Button
                onClick={() => window.print()}
                variant="outline"
                className="border-red-500 text-red-400 hover:bg-red-950/50 hover:border-red-400 flex-1 font-semibold"
              >
                Imprimir
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="min-h-screen py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <HeartCrack className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-2">
              Finalizar Pedido
            </h1>
            <p className="text-gray-400">
              Completa tus datos para recibir tu pedido del despecho
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Form */}
            <Card className="bg-black/60 border-red-900/50 p-6">
              <h2 className="text-xl font-bold text-red-400 mb-6">
                Datos de Entrega
              </h2>
              <form onSubmit={handleSubmitOrder} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-gray-300">
                    Nombre completo *
                  </Label>
                  <Input
                    id="name"
                    required
                    value={orderDetails.name}
                    onChange={(e) => setOrderDetails({ ...orderDetails, name: e.target.value })}
                    className="bg-black/40 border-red-900/30 text-white"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-gray-300">
                    Teléfono *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={orderDetails.phone}
                    onChange={(e) => setOrderDetails({ ...orderDetails, phone: e.target.value })}
                    className="bg-black/40 border-red-900/30 text-white"
                    placeholder="+34 666 123 456"
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-gray-300">
                    Dirección de entrega *
                  </Label>
                  <Textarea
                    id="address"
                    required
                    value={orderDetails.address}
                    onChange={(e) => setOrderDetails({ ...orderDetails, address: e.target.value })}
                    className="bg-black/40 border-red-900/30 text-white"
                    placeholder="Calle, número, piso, ciudad..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="notes" className="text-gray-300">
                    Notas adicionales
                  </Label>
                  <Textarea
                    id="notes"
                    value={orderDetails.notes}
                    onChange={(e) => setOrderDetails({ ...orderDetails, notes: e.target.value })}
                    className="bg-black/40 border-red-900/30 text-white"
                    placeholder="Instrucciones especiales, alergias, etc."
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 border-red-900/30 text-gray-300 hover:bg-red-950/30"
                  >
                    Volver al carrito
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    Confirmar Pedido
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </form>
            </Card>

            {/* Order Summary */}
            <Card className="bg-black/60 border-red-900/50 p-6">
              <h2 className="text-xl font-bold text-red-400 mb-6">
                Resumen del Pedido
              </h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-gray-300 border-b border-red-900/20 pb-3">
                    <div>
                      <p className="text-white">{item.name}</p>
                      <p className="text-sm text-gray-400">Cantidad: {item.quantity}</p>
                    </div>
                    <p className="text-white">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-red-900/30 pt-4 space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {appliedReward && appliedReward.type === 'discount' && (
                  <div className="flex justify-between text-yellow-500">
                    <span className="flex items-center gap-2">
                      <Gift className="w-4 h-4" />
                      Descuento ({appliedReward.value}%):
                    </span>
                    <span>-{formatPrice(subtotal * (appliedReward.value / 100))}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-300">
                  <span>Envío:</span>
                  <span>{formatPrice(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-2xl font-bold text-red-500 pt-2">
                  <span>Total:</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {appliedReward && (
                <div className="mt-4 bg-gradient-to-r from-yellow-950/30 to-red-950/30 border border-yellow-600/50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Gift className="w-5 h-5 text-yellow-500" />
                      <div>
                        <p className="text-yellow-500 font-medium text-sm">Recompensa aplicada</p>
                        <p className="text-gray-400 text-xs">{appliedReward.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={clearReward}
                      className="text-gray-400 hover:text-red-400 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {user && user.role === 'client' && (
                <div className="mt-4 bg-gradient-to-r from-yellow-950/30 to-red-950/30 border border-yellow-600/50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <span className="text-yellow-500 font-medium text-sm">Ganarás con este pedido:</span>
                    </div>
                    <span className="text-yellow-500 font-bold text-lg">
                      +{Math.floor(total / 10000)} {Math.floor(total / 10000) === 1 ? 'punto' : 'puntos'}
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-4 bg-red-950/20 border border-red-900/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm">
                  <HeartCrack className="w-4 h-4 inline mr-2" />
                  Tiempo estimado de entrega: 30-45 minutos
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <HeartCrack className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-2">
            Pedidos a Domicilio
          </h1>
          <p className="text-gray-400">
            Tu comida del despecho, directo a tu puerta
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="w-20 h-20 text-red-600 mx-auto mb-6 opacity-50" />
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              Tu carrito está vacío... como tu corazón
            </h2>
            <p className="text-gray-400 mb-8">
              Añade algunos platos del menú para empezar tu pedido
            </p>
            <Button
              onClick={() => window.location.href = '/menu'}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Ver Menú
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <Card key={item.id} className="bg-black/60 border-red-900/50 p-6">
                  <div className="flex items-start gap-4">
                    <HeartCrack className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-red-400 mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-black/40 rounded-lg border border-red-900/30">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-red-400 hover:bg-red-950/30 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-white font-bold w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-red-400 hover:bg-red-950/30 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="text-xl font-bold text-red-500">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-950/30 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-black/60 border-red-900/50 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-red-400 mb-6">
                  Resumen del Pedido
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal:</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {appliedReward && appliedReward.type === 'discount' && (
                    <div className="flex justify-between text-yellow-500">
                      <span className="flex items-center gap-2">
                        <Gift className="w-4 h-4" />
                        Descuento ({appliedReward.value}%):
                      </span>
                      <span>-{formatPrice(subtotal * (appliedReward.value / 100))}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-300">
                    <span>Envío:</span>
                    <span>{formatPrice(deliveryFee)}</span>
                  </div>
                  <div className="border-t border-red-900/30 pt-3 flex justify-between text-2xl font-bold text-red-500">
                    <span>Total:</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {appliedReward && (
                  <div className="mb-4 bg-gradient-to-r from-yellow-950/30 to-red-950/30 border border-yellow-600/50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Gift className="w-5 h-5 text-yellow-500" />
                        <div>
                          <p className="text-yellow-500 font-medium text-sm">Recompensa aplicada</p>
                          <p className="text-gray-400 text-xs">{appliedReward.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={clearReward}
                        className="text-gray-400 hover:text-red-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg"
                >
                  Proceder al Pago
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                {user && user.role === 'client' && (
                  <div className="mt-4 bg-gradient-to-r from-yellow-950/30 to-red-950/30 border border-yellow-600/50 rounded-lg p-4">
                    <div className="flex items-center justify-center gap-2">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <span className="text-yellow-500 font-medium text-sm">
                        Este pedido te dará +{Math.floor(total / 10000)} {Math.floor(total / 10000) === 1 ? 'punto' : 'puntos'}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-4 bg-red-950/20 border border-red-900/30 rounded-lg p-4">
                  <HeartCrack className="w-6 h-6 text-red-600 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm text-center">
                    Envío gratis en pedidos superiores a $200.000 COP
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
