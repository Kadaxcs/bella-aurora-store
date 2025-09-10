import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { categories } from "@/data/products";

export const CategorySection = () => {
  return (
    <section className="bella-aurora-section relative overflow-hidden">
      {/* Elegant Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background"></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-16 right-16 text-primary/8 h-12 w-12 bella-aurora-float" style={{ animationDelay: '1s' }} />
        <Star className="absolute bottom-20 left-16 text-accent/10 h-8 w-8 bella-aurora-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="bella-aurora-container relative z-10">
        <div className="text-center mb-16 bella-aurora-float">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm rounded-full text-primary font-semibold text-sm uppercase tracking-wide mb-8 bella-aurora-glow border border-primary/30">
            <Sparkles className="h-4 w-4" />
            Nossas Coleções
            <Sparkles className="h-4 w-4" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Categorias de</span>{' '}
            <span className="bella-aurora-text-gradient">Joias</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed font-body">
            Descubra nossa coleção completa de joias e semi-joias cuidadosamente selecionadas para realçar sua beleza única em cada ocasião especial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/categoria/${category.slug}`}
              className="group bella-aurora-float"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <Card className="bella-aurora-product-card overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                    
                    {/* Category overlay */}
                    <div className="absolute inset-0 flex items-end p-6">
                      <div className="text-white">
                        <h3 className="font-heading text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                          {category.name}
                        </h3>
                        <p className="text-white/90 text-sm font-body leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                          {category.description}
                        </p>
                        <div className="inline-flex items-center text-primary font-semibold font-subheading opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                          Explorar Coleção
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 bella-aurora-card bg-card/90 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                          {category.name}
                        </h4>
                        <p className="text-sm text-muted-foreground font-body">
                          {category.description}
                        </p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 bella-aurora-glow">
                        <ArrowRight className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 bella-aurora-float">
          <div className="bella-aurora-card p-8 rounded-2xl max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 bella-aurora-glow">
              <Sparkles className="text-white h-8 w-8" />
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">Não encontrou o que procurava?</h3>
            <p className="text-muted-foreground mb-6 font-body leading-relaxed">
              Nossa equipe está sempre pronta para ajudar você a encontrar a joia perfeita para cada momento especial da sua vida.
            </p>
            <Link
              to="/contato"
              className="inline-flex items-center bella-aurora-button px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              Fale Conosco
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

