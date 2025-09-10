import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  sale_price?: number;
  images: string[];
  short_description: string;
  is_featured: boolean;
  stock_quantity: number;
}

interface SearchPageProps {
  searchQuery?: string;
}

export const SearchPage = ({ searchQuery = "" }: SearchPageProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState(searchQuery);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (searchQuery) {
      setQuery(searchQuery);
      handleSearch(searchQuery);
    }
  }, [searchQuery]);

  const handleSearch = async (searchTerm: string = query) => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setHasSearched(true);

    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .or(`name.ilike.%${searchTerm}%,short_description.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) throw error;

      const formattedProducts = (data || []).map(product => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        sale_price: product.sale_price,
        images: Array.isArray(product.images) 
          ? (product.images as string[]) 
          : product.images 
            ? [product.images as string] 
            : [],
        short_description: product.short_description || '',
        is_featured: product.is_featured || false,
        stock_quantity: product.stock_quantity || 0
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.error("Error searching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-8">
          <h1 className="text-3xl font-bold text-center mb-6">
            {hasSearched ? `Resultados para "${query}"` : "Buscar Produtos"}
          </h1>
          
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Digite o que você está procurando..."
                className="pl-10 h-12 text-lg"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? "Buscando..." : "Buscar"}
            </Button>
          </form>
        </div>

        {/* Results */}
        {hasSearched && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h2 className="text-xl font-semibold">
                  {products.length} produtos encontrados
                </h2>
                <Badge variant="outline">
                  Busca: "{query}"
                </Badge>
              </div>
              {products.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery("");
                    setProducts([]);
                    setHasSearched(false);
                  }}
                >
                  Limpar busca
                </Button>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-square bg-muted animate-pulse" />
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded animate-pulse" />
                        <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
                        <div className="h-6 bg-muted rounded w-1/2 animate-pulse" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-medium mb-2">Nenhum produto encontrado</h3>
                <p className="text-muted-foreground mb-6">
                  Não encontramos produtos que correspondam à sua busca por "{query}".
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Sugestões:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Verifique a ortografia das palavras</li>
                    <li>• Use termos mais gerais</li>
                    <li>• Tente palavras diferentes</li>
                  </ul>
                </div>
                <Button
                  className="mt-6"
                  onClick={() => {
                    setQuery("");
                    setProducts([]);
                    setHasSearched(false);
                  }}
                >
                  Explorar Produtos
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Popular Searches or Categories */}
        {!hasSearched && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Categorias Populares</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Eletrônicos",
                "Moda",
                "Casa e Jardim",
                "Esportes",
                "Beleza",
                "Livros",
                "Brinquedos",
                "Automotivo"
              ].map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  className="h-12"
                  onClick={() => {
                    setQuery(category);
                    handleSearch(category);
                  }}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};