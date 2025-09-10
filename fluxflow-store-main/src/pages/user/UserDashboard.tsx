import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Package, Heart, MapPin, Settings, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";

interface Order {
  id: string;
  order_number: string;
  total: number;
  status: string;
  created_at: string;
}

interface WishlistItem {
  id: string;
  products: {
    id: string;
    name: string;
    slug: string;
    price: number;
    sale_price?: number;
    images: string[];
  };
}

export const UserDashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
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
      await Promise.all([
        fetchProfile(user.id),
        fetchOrders(user.id),
        fetchWishlist(user.id)
      ]);
      setLoading(false);
    };

    checkAuth();
  }, [navigate]);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (data && !error) {
        setProfile(data);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const fetchOrders = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("id, order_number, total, status, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const fetchWishlist = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("wishlist")
        .select(`
          id,
          products (
            id,
            name,
            slug,
            price,
            sale_price,
            images
          )
        `)
        .eq("user_id", userId);

      if (error) throw error;
      
      const formattedWishlist = (data || []).map(item => ({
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
      
      setWishlist(formattedWishlist);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast({
        title: "Logout realizado",
        description: "Você foi desconectado com sucesso"
      });
      
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
      toast({
        title: "Erro",
        description: "Erro ao fazer logout",
        variant: "destructive"
      });
    }
  };

  const removeFromWishlist = async (itemId: string) => {
    try {
      const { error } = await supabase
        .from("wishlist")
        .delete()
        .eq("id", itemId);

      if (error) throw error;
      
      setWishlist(items => items.filter(item => item.id !== itemId));
      
      toast({
        title: "Removido",
        description: "Item removido da lista de desejos"
      });
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      toast({
        title: "Erro",
        description: "Erro ao remover item",
        variant: "destructive"
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success text-success-foreground";
      case "shipped":
        return "bg-primary text-primary-foreground";
      case "pending":
        return "bg-warning text-warning-foreground";
      case "cancelled":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Entregue";
      case "shipped":
        return "Enviado";
      case "pending":
        return "Pendente";
      case "cancelled":
        return "Cancelado";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-48"></div>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="h-64 bg-muted rounded"></div>
              <div className="md:col-span-3 h-64 bg-muted rounded"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Minha Conta</h1>
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sair
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      {profile?.first_name || "Usuário"} {profile?.last_name || ""}
                    </h3>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <nav className="space-y-2">
                  <Link
                    to="/minha-conta"
                    className="flex items-center space-x-2 p-2 rounded-lg bg-primary/10 text-primary"
                  >
                    <User className="h-4 w-4" />
                    <span>Perfil</span>
                  </Link>
                  <Link
                    to="/meus-pedidos"
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                  >
                    <Package className="h-4 w-4" />
                    <span>Meus Pedidos</span>
                  </Link>
                  <Link
                    to="/favoritos"
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                  >
                    <Heart className="h-4 w-4" />
                    <span>Lista de Desejos</span>
                  </Link>
                  <Link
                    to="/enderecos"
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Endereços</span>
                  </Link>
                  <Link
                    to="/configuracoes"
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                  >
                    <Settings className="h-4 w-4" />
                    <span>Configurações</span>
                  </Link>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Resumo</TabsTrigger>
                <TabsTrigger value="orders">Pedidos</TabsTrigger>
                <TabsTrigger value="wishlist">Lista de Desejos</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center space-x-2">
                        <Package className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-2xl font-bold">{orders.length}</p>
                          <p className="text-sm text-muted-foreground">Pedidos</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center space-x-2">
                        <Heart className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-2xl font-bold">{wishlist.length}</p>
                          <p className="text-sm text-muted-foreground">Favoritos</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-2xl font-bold">1</p>
                          <p className="text-sm text-muted-foreground">Endereços</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Orders */}
                <Card>
                  <CardHeader>
                    <CardTitle>Pedidos Recentes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {orders.length > 0 ? (
                      <div className="space-y-4">
                        {orders.slice(0, 3).map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <p className="font-medium">#{order.order_number}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.created_at).toLocaleDateString("pt-BR")}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">
                                R$ {order.total.toFixed(2).replace(".", ",")}
                              </p>
                              <Badge className={getStatusColor(order.status)}>
                                {getStatusText(order.status)}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Nenhum pedido encontrado</p>
                        <Button asChild className="mt-4">
                          <Link to="/produtos">Começar a Comprar</Link>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="orders" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Todos os Pedidos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {orders.length > 0 ? (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <p className="font-medium">#{order.order_number}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.created_at).toLocaleDateString("pt-BR")}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">
                                R$ {order.total.toFixed(2).replace(".", ",")}
                              </p>
                              <Badge className={getStatusColor(order.status)}>
                                {getStatusText(order.status)}
                              </Badge>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                              <Link to={`/pedido/${order.order_number}`}>Ver Detalhes</Link>
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Nenhum pedido encontrado</p>
                        <Button asChild className="mt-4">
                          <Link to="/produtos">Começar a Comprar</Link>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="wishlist" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Lista de Desejos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {wishlist.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {wishlist.map((item) => {
                          const product = item.products;
                          const price = product.sale_price || product.price;
                          const image = product.images[0] || "/placeholder.svg";

                          return (
                            <div key={item.id} className="flex space-x-4 p-4 border rounded-lg">
                              <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                  src={image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm truncate">{product.name}</h4>
                                <p className="text-price font-semibold">
                                  R$ {price.toFixed(2).replace(".", ",")}
                                </p>
                                <div className="flex items-center space-x-2 mt-2">
                                  <Button size="sm" asChild>
                                    <Link to={`/produto/${product.slug}`}>Ver Produto</Link>
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => removeFromWishlist(item.id)}
                                  >
                                    Remover
                                  </Button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Sua lista de desejos está vazia</p>
                        <Button asChild className="mt-4">
                          <Link to="/produtos">Descobrir Produtos</Link>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};