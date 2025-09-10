import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Truck, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";

interface CartItem {
  id: string;
  quantity: number;
  products: {
    id: string;
    name: string;
    price: number;
    sale_price?: number;
    images: string[];
  };
}

interface Address {
  id?: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  postal_code: string;
}

export const CheckoutPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [address, setAddress] = useState<Address>({
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    postal_code: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth");
        return;
      }
      setUser(user);
      await fetchCartItems(user.id);
      await fetchUserAddress(user.id);
    };

    checkAuth();
  }, [navigate]);

  const fetchCartItems = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("cart_items")
        .select(`
          id,
          quantity,
          products (
            id,
            name,
            price,
            sale_price,
            images
          )
        `)
        .eq("user_id", userId);

      if (error) throw error;
      
      const formattedItems = (data || []).map(item => ({
        ...item,
        products: {
          ...item.products,
          images: Array.isArray(item.products.images) 
            ? item.products.images as string[]
            : item.products.images 
              ? [item.products.images as string] 
              : []
        }
      }));
      
      setCartItems(formattedItems);
    } catch (error) {
      console.error("Error fetching cart items:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserAddress = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("addresses")
        .select("*")
        .eq("user_id", userId)
        .eq("is_default", true)
        .single();

      if (data && !error) {
        setAddress({
          ...data,
          postal_code: data.zip_code || ""
        });
      }
    } catch (error) {
      console.error("Error fetching address:", error);
    }
  };

  const calculateShipping = () => {
    // Simulação de cálculo de frete
    if (shippingMethod === "express") return 29.90;
    if (shippingMethod === "standard") return 12.90;
    return 0;
  };

  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.products.sale_price || item.products.price;
    return sum + (price * item.quantity);
  }, 0);

  const shipping = calculateShipping();
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || cartItems.length === 0) return;

    setProcessing(true);
    try {
      // Create order
      const orderNumber = `ORD-${Date.now()}`;
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          order_number: orderNumber,
          subtotal: subtotal,
          total: total,
          shipping_cost: shipping,
          status: "pending" as const,
          payment_method: paymentMethod as "credit_card" | "pix" | "boleto",
          shipping_address: JSON.stringify(address),
          user_id: user.id
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = cartItems.map(item => {
        const price = item.products.sale_price || item.products.price;
        return {
          order_id: order.id,
          product_id: item.products.id,
          quantity: item.quantity,
          price: price,
          total: price * item.quantity
        };
      });

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Clear cart
      const { error: cartError } = await supabase
        .from("cart_items")
        .delete()
        .eq("user_id", user.id);

      if (cartError) throw cartError;

      toast({
        title: "Pedido realizado!",
        description: `Pedido #${order.order_number} criado com sucesso`
      });

      navigate(`/pedido/${order.order_number}`);
    } catch (error) {
      console.error("Error creating order:", error);
      toast({
        title: "Erro",
        description: "Erro ao processar pedido",
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-32"></div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="h-64 bg-muted rounded"></div>
                <div className="h-64 bg-muted rounded"></div>
              </div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Carrinho vazio</h1>
          <p className="text-muted-foreground mb-6">
            Adicione produtos ao carrinho para continuar
          </p>
          <Button asChild>
            <Link to="/produtos">Ver Produtos</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-2 mb-6">
          <Link to="/produtos">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">Finalizar Compra</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Forms */}
            <div className="space-y-6">
              {/* Shipping Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Endereço de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Label htmlFor="postal_code">CEP</Label>
                      <Input
                        id="postal_code"
                        value={address.postal_code}
                        onChange={(e) => setAddress({...address, postal_code: e.target.value})}
                        placeholder="00000-000"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="street">Rua</Label>
                      <Input
                        id="street"
                        value={address.street}
                        onChange={(e) => setAddress({...address, street: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="number">Número</Label>
                      <Input
                        id="number"
                        value={address.number}
                        onChange={(e) => setAddress({...address, number: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="complement">Complemento</Label>
                      <Input
                        id="complement"
                        value={address.complement}
                        onChange={(e) => setAddress({...address, complement: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="neighborhood">Bairro</Label>
                      <Input
                        id="neighborhood"
                        value={address.neighborhood}
                        onChange={(e) => setAddress({...address, neighborhood: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">Cidade</Label>
                      <Input
                        id="city"
                        value={address.city}
                        onChange={(e) => setAddress({...address, city: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="state">Estado</Label>
                      <Input
                        id="state"
                        value={address.state}
                        onChange={(e) => setAddress({...address, state: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Método de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg">
                      <RadioGroupItem value="standard" id="standard" />
                      <Label htmlFor="standard" className="flex-1">
                        <div className="flex justify-between">
                          <span>Entrega Padrão (5-10 dias úteis)</span>
                          <span className="font-semibold">R$ 12,90</span>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg">
                      <RadioGroupItem value="express" id="express" />
                      <Label htmlFor="express" className="flex-1">
                        <div className="flex justify-between">
                          <span>Entrega Expressa (2-5 dias úteis)</span>
                          <span className="font-semibold">R$ 29,90</span>
                        </div>
                      </Label>
                    </div>
                    {subtotal >= 199 && (
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="free" id="free" />
                        <Label htmlFor="free" className="flex-1">
                          <div className="flex justify-between">
                            <span>Frete Grátis (7-12 dias úteis)</span>
                            <span className="font-semibold text-success">Grátis</span>
                          </div>
                        </Label>
                      </div>
                    )}
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Método de Pagamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg">
                      <RadioGroupItem value="credit_card" id="credit_card" />
                      <Label htmlFor="credit_card">Cartão de Crédito</Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg">
                      <RadioGroupItem value="pix" id="pix" />
                      <Label htmlFor="pix">PIX (5% de desconto)</Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg">
                      <RadioGroupItem value="boleto" id="boleto" />
                      <Label htmlFor="boleto">Boleto Bancário</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div>
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Resumo do Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {cartItems.map((item) => {
                      const product = item.products;
                      const price = product.sale_price || product.price;
                      const image = Array.isArray(product.images) 
                        ? product.images[0] 
                        : product.images || "/placeholder.svg";

                      return (
                        <div key={item.id} className="flex space-x-3">
                          <div className="w-12 h-12 bg-muted rounded overflow-hidden flex-shrink-0">
                            <img
                              src={image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium truncate">{product.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {item.quantity}x R$ {price.toFixed(2).replace(".", ",")}
                            </p>
                          </div>
                          <div className="text-sm font-medium">
                            R$ {(price * item.quantity).toFixed(2).replace(".", ",")}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Separator />

                  {/* Order Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Frete</span>
                      <span>
                        {shipping === 0 ? "Grátis" : `R$ ${shipping.toFixed(2).replace(".", ",")}`}
                      </span>
                    </div>
                    {paymentMethod === "pix" && (
                      <div className="flex justify-between text-sm text-success">
                        <span>Desconto PIX (5%)</span>
                        <span>-R$ {(total * 0.05).toFixed(2).replace(".", ",")}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-price">
                        R$ {paymentMethod === "pix" 
                          ? (total * 0.95).toFixed(2).replace(".", ",")
                          : total.toFixed(2).replace(".", ",")
                        }
                      </span>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={processing}>
                    {processing ? "Processando..." : "Finalizar Compra"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
};