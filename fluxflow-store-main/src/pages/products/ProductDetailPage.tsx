import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Star, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw, Sparkles, Share2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/products/ProductCard";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { getAllProducts, getProductBySlug, getRelatedProducts, Product } from "@/data/products";

export const ProductDetailPage = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      const foundProduct = getProductBySlug(slug);
      if (foundProduct) {
        setProduct(foundProduct);
        const related = getRelatedProducts(foundProduct.id, foundProduct.category);
        setRelatedProducts(related);
      }
      setLoading(false);
    }
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    
    toast({
      title: "Produto adicionado ao carrinho!",
      description: `${quantity}x ${product.name} foi adicionado ao seu carrinho.`,
    });
  };

  const handleToggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removido dos favoritos" : "Adicionado aos favoritos",
      description: isWishlisted 
        ? "Produto removido da sua lista de desejos" 
        : "Produto adicionado à sua lista de desejos",
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: product?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copiado!",
        description: "O link do produto foi copiado para a área de transferência.",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="bella-aurora-container py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground font-body">Carregando produto...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="bella-aurora-container py-20">
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold mb-4">Produto não encontrado</h1>
            <p className="text-muted-foreground mb-8 font-body">
              O produto que você está procurando não existe ou foi removido.
            </p>
            <Button asChild className="bella-aurora-button">
              <Link to="/produtos">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar aos produtos
              </Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="bella-aurora-container py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm mb-8 font-subheading">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
            Início
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link to="/produtos" className="text-muted-foreground hover:text-primary transition-colors">
            Produtos
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link to={`/categoria/${product.category}`} className="text-muted-foreground hover:text-primary transition-colors">
            {product.categoryName}
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bella-aurora-card">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.featured && (
                <Badge className="absolute top-4 left-4 bg-gradient-to-r from-primary to-accent text-white shadow-lg font-semibold bella-aurora-glow">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Destaque
                </Badge>
              )}
              {discount > 0 && (
                <Badge className="absolute top-4 right-4 bg-gradient-to-r from-accent to-primary text-white shadow-lg font-semibold bella-aurora-pulse">
                  -{discount}%
                </Badge>
              )}
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300",
                      selectedImage === index 
                        ? "border-primary shadow-lg" 
                        : "border-transparent hover:border-primary/50"
                    )}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - Imagem ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="mb-3 text-primary border-primary font-subheading">
                {product.categoryName}
              </Badge>
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground font-body leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-5 w-5",
                        i < Math.floor(product.rating!)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground/40"
                      )}
                    />
                  ))}
                </div>
                <span className="font-semibold text-primary font-subheading">
                  {product.rating}
                </span>
                {product.reviewCount && (
                  <span className="text-muted-foreground font-subheading">
                    ({product.reviewCount} avaliações)
                  </span>
                )}
              </div>
            )}

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <span className="font-heading text-3xl font-bold bella-aurora-price">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xl text-muted-foreground line-through font-subheading">
                    R$ {product.originalPrice.toFixed(2).replace(".", ",")}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground font-subheading">
                {product.installments}
              </p>
              {discount > 0 && (
                <p className="text-green-600 font-semibold font-subheading">
                  Economize R$ {((product.originalPrice || 0) - product.price).toFixed(2).replace(".", ",")}
                </p>
              )}
            </div>

            {/* Material */}
            <div className="bella-aurora-card bg-primary/5 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="font-semibold text-primary font-subheading">
                  Material: {product.material}
                </span>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="font-semibold font-subheading">Quantidade:</label>
                <div className="flex items-center border rounded-lg bella-aurora-card">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="h-10 w-10"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-semibold min-w-[3rem] text-center font-subheading">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 h-12 bella-aurora-button text-base font-semibold"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {product.inStock ? 'Adicionar ao Carrinho' : 'Indisponível'}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleToggleWishlist}
                  className="h-12 w-12 bella-aurora-button-outline"
                >
                  <Heart
                    className={cn(
                      "h-5 w-5",
                      isWishlisted ? "fill-primary text-primary" : ""
                    )}
                  />
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleShare}
                  className="h-12 w-12 bella-aurora-button-outline"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Truck className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm font-subheading">Frete Grátis</p>
                  <p className="text-xs text-muted-foreground font-body">Acima de R$ 299</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm font-subheading">Compra Segura</p>
                  <p className="text-xs text-muted-foreground font-body">SSL Criptografado</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <RotateCcw className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm font-subheading">30 Dias</p>
                  <p className="text-xs text-muted-foreground font-body">Para trocas</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="grid w-full grid-cols-3 bella-aurora-card">
            <TabsTrigger value="description" className="font-subheading">Descrição</TabsTrigger>
            <TabsTrigger value="care" className="font-subheading">Cuidados</TabsTrigger>
            <TabsTrigger value="shipping" className="font-subheading">Entrega</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <Card className="bella-aurora-card">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-4">Sobre este produto</h3>
                <p className="text-muted-foreground leading-relaxed font-body">
                  {product.description}
                </p>
                <div className="mt-6 space-y-2">
                  <p className="font-semibold font-subheading">Especificações:</p>
                  <ul className="text-muted-foreground space-y-1 font-body">
                    <li>• Material: {product.material}</li>
                    <li>• Categoria: {product.categoryName}</li>
                    <li>• Garantia: 6 meses contra defeitos de fabricação</li>
                    <li>• Certificado de qualidade incluso</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="care" className="mt-6">
            <Card className="bella-aurora-card">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-4">Cuidados com sua joia</h3>
                <div className="space-y-4 text-muted-foreground font-body">
                  <p>Para manter sua joia sempre brilhante e conservada:</p>
                  <ul className="space-y-2">
                    <li>• Evite contato com perfumes, cremes e produtos químicos</li>
                    <li>• Guarde em local seco e arejado</li>
                    <li>• Limpe com pano macio e seco</li>
                    <li>• Retire antes de atividades físicas ou banho</li>
                    <li>• Use produtos específicos para limpeza quando necessário</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="shipping" className="mt-6">
            <Card className="bella-aurora-card">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-4">Informações de entrega</h3>
                <div className="space-y-4 text-muted-foreground font-body">
                  <div>
                    <p className="font-semibold text-foreground font-subheading">Frete Grátis</p>
                    <p>Para compras acima de R$ 299,00 em todo o Brasil</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground font-subheading">Prazo de entrega</p>
                    <p>• Região Sudeste: 2-4 dias úteis</p>
                    <p>• Demais regiões: 5-10 dias úteis</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground font-subheading">Embalagem especial</p>
                    <p>Todas as joias são enviadas em embalagem premium da Bella Aurora</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl font-bold mb-4">
                <span className="text-foreground">Produtos</span>{' '}
                <span className="bella-aurora-text-gradient">Relacionados</span>
              </h2>
              <p className="text-muted-foreground font-body">
                Outras joias que você pode gostar
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <div 
                  key={relatedProduct.id}
                  className="bella-aurora-float"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

