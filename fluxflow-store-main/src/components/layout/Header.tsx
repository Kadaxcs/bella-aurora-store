import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartItemsCount = 0; // TODO: Connect to cart state
  const wishlistCount = 0; // TODO: Connect to wishlist state

  const navigation = [
    { name: "Anéis", href: "/categoria/aneis" },
    { name: "Brincos", href: "/categoria/brincos" },
    { name: "Colares", href: "/categoria/colares" },
    { name: "Pulseiras", href: "/categoria/pulseiras" },
    { name: "Conjuntos", href: "/categoria/conjuntos" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bella-aurora-card backdrop-blur-lg">
      {/* Bella Aurora Top banner */}
      <div className="bg-gradient-to-r from-primary via-accent to-primary text-white py-3 text-center text-sm font-medium relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent bella-aurora-shimmer"></div>
        <p className="relative z-10 font-subheading flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4" />
          Frete grátis para compras acima de R$ 299 + 12x sem juros!
          <Sparkles className="h-4 w-4" />
        </p>
      </div>

      {/* Bella Aurora Main header */}
      <div className="bella-aurora-container relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
        <div className="flex h-20 items-center justify-between relative z-10">
          {/* Mobile menu trigger */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-12 w-12 bella-aurora-card hover:bg-primary/10 rounded-xl"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bella-aurora-card border-primary/20">
              <div className="flex flex-col space-y-6 mt-8">
                <Link
                  to="/"
                  className="flex items-center space-x-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="h-10 w-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg bella-aurora-glow">
                    <Sparkles className="text-white h-5 w-5" />
                  </div>
                  <span className="font-heading font-bold text-2xl bella-aurora-text-gradient">Bella Aurora</span>
                </Link>
                <nav className="flex flex-col space-y-3">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="text-foreground hover:text-primary transition-all duration-300 px-4 py-3 rounded-xl hover:bg-primary/5 font-medium hover:translate-x-1 font-subheading"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
                <div className="pt-4 border-t border-primary/20">
                  <Link
                    to="/sobre"
                    className="text-muted-foreground hover:text-primary transition-colors font-subheading text-sm"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Nossa História
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Bella Aurora Logo */}
          <Link to="/" className="flex items-center space-x-3 bella-aurora-glow">
            <div className="h-12 w-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg bella-aurora-float">
              <Sparkles className="text-white h-6 w-6" />
            </div>
            <div className="hidden sm:block">
              <span className="font-heading font-bold text-3xl bella-aurora-text-gradient block leading-none">
                Bella Aurora
              </span>
              <span className="font-subheading text-xs text-muted-foreground uppercase tracking-wider">
                Joias & Semi-joias
              </span>
            </div>
          </Link>

          {/* Bella Aurora Desktop navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="relative text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-4 rounded-xl hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 group font-subheading"
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
              </Link>
            ))}
          </nav>

          {/* Bella Aurora Search bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-lg mx-8">
            <form 
              className="relative w-full group"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const searchQuery = formData.get('search') as string;
                if (searchQuery.trim()) {
                  window.location.href = `/buscar?q=${encodeURIComponent(searchQuery.trim())}`;
                }
              }}
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 group-focus-within:text-primary transition-colors" />
              <Input
                name="search"
                placeholder="Buscar joias perfeitas para você..."
                className="pl-12 pr-6 h-12 rounded-2xl bella-aurora-card border-primary/20 focus:border-primary bg-background/80 backdrop-blur-sm text-base font-body placeholder:text-muted-foreground/70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-focus-within:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none"></div>
            </form>
          </div>

          {/* Bella Aurora Actions */}
          <div className="flex items-center space-x-3">
            {/* Search mobile */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-12 w-12 bella-aurora-card hover:bg-primary/10 rounded-xl"
              onClick={() => window.location.href = '/buscar'}
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Buscar</span>
            </Button>

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="relative h-12 w-12 bella-aurora-card hover:bg-primary/10 rounded-xl bella-aurora-glow"
            >
              <Link to="/favoritos">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-6 w-6 p-0 flex items-center justify-center text-xs bg-gradient-to-r from-primary to-accent text-white shadow-lg bella-aurora-pulse"
                  >
                    {wishlistCount}
                  </Badge>
                )}
                <span className="sr-only">Lista de desejos</span>
              </Link>
            </Button>

            {/* Cart */}
            <CartDrawer>
              <Button
                variant="ghost"
                size="icon"
                className="relative h-12 w-12 bella-aurora-card hover:bg-primary/10 rounded-xl bella-aurora-glow"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-6 w-6 p-0 flex items-center justify-center text-xs bg-gradient-to-r from-primary to-accent text-white shadow-lg bella-aurora-pulse"
                  >
                    {cartItemsCount}
                  </Badge>
                )}
                <span className="sr-only">Carrinho de compras</span>
              </Button>
            </CartDrawer>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-12 w-12 bella-aurora-card hover:bg-primary/10 rounded-xl bella-aurora-glow">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Menu do usuário</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bella-aurora-card border-primary/20 shadow-lg">
                <DropdownMenuItem asChild>
                  <Link to="/auth" className="font-medium font-subheading">✨ Entrar / Cadastrar</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/minha-conta" className="font-medium font-subheading">👤 Minha Conta</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/pedidos" className="font-medium font-subheading">📦 Meus Pedidos</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/admin" className="font-medium font-subheading">⚙️ Painel Admin</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

