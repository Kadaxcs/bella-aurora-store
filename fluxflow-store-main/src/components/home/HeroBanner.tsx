import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const banners = [
  {
    id: 1,
    title: "Anéis Encantadores",
    subtitle: "Cada anel conta uma história única de elegância e sofisticação",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&h=600&fit=crop",
    cta: "Descobrir Anéis",
    href: "/categoria/aneis",
    accent: "Coleção Exclusiva"
  },
  {
    id: 2,
    title: "Brincos Deslumbrantes", 
    subtitle: "Realce sua beleza natural com peças que capturam a luz perfeitamente",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&h=600&fit=crop",
    cta: "Ver Brincos",
    href: "/categoria/brincos",
    accent: "Novos Lançamentos"
  },
  {
    id: 3,
    title: "Colares Únicos",
    subtitle: "Transforme qualquer look com a delicadeza e o brilho dos nossos colares",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&h=600&fit=crop",
    cta: "Explorar Colares",
    href: "/categoria/colares",
    accent: "Peças Especiais"
  }
];

export const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden bella-aurora-hero">
      {/* Elegant Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, hsl(45 85% 55% / 0.3) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, hsl(15 65% 75% / 0.3) 0%, transparent 50%)
        `
      }}></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-20 left-10 text-primary/20 h-6 w-6 bella-aurora-float" style={{ animationDelay: '0s' }} />
        <Star className="absolute top-40 right-20 text-accent/30 h-4 w-4 bella-aurora-float" style={{ animationDelay: '1s' }} />
        <Sparkles className="absolute bottom-32 left-20 text-primary/15 h-5 w-5 bella-aurora-float" style={{ animationDelay: '2s' }} />
        <Star className="absolute bottom-20 right-10 text-accent/25 h-3 w-3 bella-aurora-float" style={{ animationDelay: '3s' }} />
      </div>
      
      {/* Slides */}
      <div className="relative h-full">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-in-out",
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
            )}
          >
            <div
              className="relative h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${banner.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/10 mix-blend-overlay" />
              
              <div className="relative h-full flex items-center">
                <div className="bella-aurora-container">
                  <div className="max-w-4xl text-white bella-aurora-float">
                    <div className="mb-8">
                      <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm text-primary font-semibold text-sm uppercase tracking-wider mb-6 rounded-full border border-primary/30 bella-aurora-glow">
                        <Sparkles className="h-4 w-4" />
                        {banner.accent}
                        <Sparkles className="h-4 w-4" />
                      </span>
                    </div>
                    <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                      <span className="bella-aurora-text-gradient block">{banner.title.split(' ')[0]}</span>
                      <span className="text-white block">{banner.title.split(' ').slice(1).join(' ')}</span>
                    </h1>
                    <p className="font-body text-xl md:text-2xl lg:text-3xl mb-12 opacity-90 font-light leading-relaxed bg-black/20 backdrop-blur-sm p-8 rounded-2xl border border-white/10 bella-aurora-card">
                      {banner.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6">
                      <Button
                        asChild
                        size="lg"
                        className="bella-aurora-button text-lg px-12 py-6 h-auto font-semibold rounded-full hover:scale-105 transition-all duration-300"
                      >
                        <a href={banner.href}>{banner.cta}</a>
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 text-lg px-10 py-6 h-auto font-semibold rounded-full transition-all duration-300 hover:scale-105 font-subheading"
                      >
                        Ver Todas as Joias
                      </Button>
                    </div>
                    
                    {/* Trust Indicators */}
                    <div className="mt-12 flex flex-wrap gap-8 text-sm opacity-80">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="font-subheading">Frete Grátis acima de R$ 299</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span className="font-subheading">12x sem juros</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="font-subheading">Garantia de qualidade</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-8 top-1/2 -translate-y-1/2 bella-aurora-card hover:bg-white/20 text-white h-14 w-14 rounded-full transition-all duration-300 hover:scale-110 border border-white/20 bella-aurora-glow"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
        <span className="sr-only">Slide anterior</span>
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-8 top-1/2 -translate-y-1/2 bella-aurora-card hover:bg-white/20 text-white h-14 w-14 rounded-full transition-all duration-300 hover:scale-110 border border-white/20 bella-aurora-glow"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
        <span className="sr-only">Próximo slide</span>
      </Button>

      {/* Dots indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-4">
        {banners.map((_, index) => (
          <button
            key={index}
            className={cn(
              "transition-all duration-500 hover:scale-125 rounded-full",
              index === currentSlide
                ? "w-12 h-3 bg-gradient-to-r from-primary to-accent shadow-lg bella-aurora-glow"
                : "w-8 h-3 bg-white/40 hover:bg-white/60"
            )}
            onClick={() => setCurrentSlide(index)}
          >
            <span className="sr-only">Ir para slide {index + 1}</span>
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

