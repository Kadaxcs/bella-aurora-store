import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { getFeaturedProducts } from "@/data/products";

export const FeaturedProducts = () => {
  const products = getFeaturedProducts();

  return (
    <section className="bella-aurora-section relative overflow-hidden">
      {/* Elegant Background */}
      <div className="absolute inset-0 bella-aurora-hero"></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-20 left-10 text-primary/10 h-8 w-8 bella-aurora-float" style={{ animationDelay: '0s' }} />
        <Star className="absolute top-40 right-20 text-accent/15 h-6 w-6 bella-aurora-float" style={{ animationDelay: '2s' }} />
        <Sparkles className="absolute bottom-32 left-20 text-primary/8 h-7 w-7 bella-aurora-float" style={{ animationDelay: '4s' }} />
      </div>
      
      <div className="bella-aurora-container relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-16 gap-8">
          <div className="bella-aurora-float">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm rounded-full text-primary font-semibold text-sm uppercase tracking-wide mb-6 bella-aurora-glow border border-primary/30">
              <Sparkles className="h-4 w-4" />
              Coleção Especial
              <Sparkles className="h-4 w-4" />
            </div>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">Joias em</span>{' '}
              <span className="bella-aurora-text-gradient">Destaque</span>
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl leading-relaxed font-body">
              Peças cuidadosamente selecionadas para realçar sua beleza única e contar sua história especial
            </p>
          </div>
          
          <Button className="hidden lg:flex bella-aurora-button h-14 px-8 rounded-2xl text-base font-semibold shadow-lg" asChild>
            <a href="/produtos">
              Ver Todas as Joias
              <ArrowRight className="ml-3 h-5 w-5" />
            </a>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="bella-aurora-float"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12 lg:hidden">
          <Button className="bella-aurora-button h-14 px-10 rounded-2xl text-base font-semibold shadow-lg" asChild>
            <a href="/produtos">
              Ver Todas as Joias
              <ArrowRight className="ml-3 h-5 w-5" />
            </a>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-16 border-t border-primary/20">
          <div className="text-center bella-aurora-card p-8 rounded-2xl bella-aurora-glow">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 bella-aurora-pulse">
              <Sparkles className="text-white h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-semibold mb-3">Qualidade Garantida</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Cada joia passa por rigoroso controle de qualidade para garantir sua satisfação
            </p>
          </div>
          
          <div className="text-center bella-aurora-card p-8 rounded-2xl bella-aurora-glow">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 bella-aurora-pulse" style={{ animationDelay: '1s' }}>
              <Star className="text-white h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-semibold mb-3">Design Exclusivo</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Peças únicas criadas especialmente para mulheres que valorizam elegância e sofisticação
            </p>
          </div>
          
          <div className="text-center bella-aurora-card p-8 rounded-2xl bella-aurora-glow">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 bella-aurora-pulse" style={{ animationDelay: '2s' }}>
              <Sparkles className="text-white h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-semibold mb-3">Atendimento Especial</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Nossa equipe está sempre pronta para ajudar você a encontrar a joia perfeita
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

