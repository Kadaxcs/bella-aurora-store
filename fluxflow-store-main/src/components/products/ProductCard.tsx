import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard = ({ product, className }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: Implement add to cart functionality
    console.log("Added to cart:", product.id);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    // TODO: Implement wishlist functionality
  };

  return (
    <Card className={cn(
      "group overflow-hidden bella-aurora-product-card hover:shadow-lg transition-all duration-500 hover:scale-105 hover:-translate-y-2",
      className
    )}>
      <Link to={`/produto/${product.slug}`}>
        <CardContent className="p-0">
          {/* Image container */}
          <div className="relative aspect-square overflow-hidden rounded-t-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
            <img
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              className={cn(
                "w-full h-full object-cover transition-all duration-700 group-hover:scale-110",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-3 z-20">
              {product.featured && (
                <Badge className="bg-gradient-to-r from-primary to-accent text-white shadow-lg font-semibold text-xs uppercase tracking-wider rounded-full px-3 py-1 bella-aurora-glow">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Destaque
                </Badge>
              )}
              {discount > 0 && (
                <Badge className="bg-gradient-to-r from-accent to-primary text-white shadow-lg font-semibold text-xs uppercase tracking-wider bella-aurora-pulse rounded-full px-3 py-1">
                  -{discount}%
                </Badge>
              )}
              {!product.inStock && (
                <Badge className="bg-muted text-muted-foreground font-semibold text-xs uppercase tracking-wider rounded-full px-3 py-1">
                  Esgotado
                </Badge>
              )}
            </div>

            {/* Action buttons */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 z-20">
              <Button
                variant="secondary"
                size="icon"
                className="h-12 w-12 bella-aurora-card hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-110 rounded-xl"
                onClick={handleToggleWishlist}
              >
                <Heart
                  className={cn(
                    "h-5 w-5 transition-colors duration-300",
                    isWishlisted ? "fill-primary text-primary" : "text-muted-foreground hover:text-primary"
                  )}
                />
                <span className="sr-only">Adicionar aos favoritos</span>
              </Button>
            </div>

            {/* Quick add to cart */}
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-20">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full h-12 bella-aurora-button font-semibold text-sm tracking-wider rounded-xl"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {!product.inStock ? 'Indisponível' : 'Adicionar ao Carrinho'}
              </Button>
            </div>
          </div>

          {/* Product info */}
          <div className="p-6 space-y-4 bg-card/90 backdrop-blur-sm rounded-b-xl">
            <div className="space-y-2">
              <span className="text-xs font-subheading font-medium text-primary uppercase tracking-wider">
                {product.categoryName}
              </span>
              <h3 className="font-heading font-semibold text-lg line-clamp-2 group-hover:text-primary transition-all duration-300 leading-tight">
                {product.name}
              </h3>
            </div>
            
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed font-body">
              {product.description}
            </p>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-4 w-4 transition-colors duration-200",
                          i < Math.floor(product.rating!)
                            ? "fill-primary text-primary"
                            : "text-muted-foreground/40"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-primary font-subheading">
                    {product.rating}
                  </span>
                </div>
                {product.reviewCount && (
                  <span className="text-xs text-muted-foreground bella-aurora-card px-3 py-1 font-medium rounded-full font-subheading">
                    {product.reviewCount} avaliações
                  </span>
                )}
              </div>
            )}

            {/* Price */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="font-heading font-bold text-2xl bella-aurora-price">
                    R$ {product.price.toFixed(2).replace(".", ",")}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through opacity-60 font-subheading">
                      R$ {product.originalPrice.toFixed(2).replace(".", ",")}
                    </span>
                  )}
                </div>
                {discount > 0 && (
                  <div className="text-right">
                    <span className="text-xs text-green-600 font-semibold uppercase tracking-wide font-subheading">
                      Economize R$ {((product.originalPrice || 0) - product.price).toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="text-sm text-muted-foreground font-subheading">
                ou {product.installments} sem juros
              </div>
            </div>

            {/* Material info */}
            <div className="flex items-center space-x-2 bella-aurora-card bg-primary/5 px-4 py-2 rounded-lg">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs text-primary font-medium uppercase tracking-wide font-subheading">
                {product.material}
              </span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
};

