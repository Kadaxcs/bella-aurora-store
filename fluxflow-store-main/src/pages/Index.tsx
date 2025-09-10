import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroBanner />
        <CategorySection />
        <FeaturedProducts />
        
        {/* Benefits section */}
        <section className="py-16 bg-accent/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Frete Grátis</h3>
                <p className="text-muted-foreground">
                  Frete grátis para compras acima de R$ 299
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-2xl">🔒</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Compra Segura</h3>
                <p className="text-muted-foreground">
                  Suas informações protegidas com criptografia SSL
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-2xl">↩️</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Devolução Fácil</h3>
                <p className="text-muted-foreground">
                  30 dias para trocar ou devolver seu produto
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
