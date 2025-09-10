import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Sparkles, Heart, Shield, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Footer = () => {
  return (
    <footer className="relative bella-aurora-hero border-t border-primary/20 overflow-hidden">
      {/* Elegant Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, hsl(45 85% 55% / 0.08) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, hsl(15 65% 75% / 0.08) 0%, transparent 50%)
          `
        }}></div>
      </div>
      
      <div className="bella-aurora-container py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Bella Aurora Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg bella-aurora-glow">
                <Sparkles className="text-white h-6 w-6" />
              </div>
              <div>
                <span className="font-heading font-bold text-2xl bella-aurora-text-gradient block leading-none">Bella Aurora</span>
                <span className="font-subheading text-xs text-muted-foreground uppercase tracking-wider">Joias & Semi-joias</span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed font-body">
              <span className="font-semibold text-foreground">Elegância que brilha em você.</span><br />
              Cada joia é cuidadosamente selecionada para realçar sua beleza única e contar sua história especial.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl bella-aurora-card hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl bella-aurora-card hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl bella-aurora-card hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Button>
            </div>
          </div>

          {/* Categorias */}
          <div className="space-y-6">
            <h3 className="font-heading font-bold text-xl text-foreground">Nossas Joias</h3>
            <nav className="flex flex-col space-y-3">
              <Link
                to="/categoria/aneis"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Anéis Elegantes</span>
              </Link>
              <Link
                to="/categoria/brincos"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Brincos Deslumbrantes</span>
              </Link>
              <Link
                to="/categoria/colares"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Colares Únicos</span>
              </Link>
              <Link
                to="/categoria/pulseiras"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Pulseiras Especiais</span>
              </Link>
              <Link
                to="/categoria/conjuntos"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Conjuntos Completos</span>
              </Link>
            </nav>
          </div>

          {/* Atendimento */}
          <div className="space-y-6">
            <h3 className="font-heading font-bold text-xl text-foreground">Atendimento</h3>
            <nav className="flex flex-col space-y-3">
              <Link
                to="/sobre"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Nossa História</span>
              </Link>
              <Link
                to="/cuidados"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Cuidados com Joias</span>
              </Link>
              <Link
                to="/garantia"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Garantia</span>
              </Link>
              <Link
                to="/trocas-devolucoes"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center space-x-2 group font-subheading"
              >
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span>Trocas e Devoluções</span>
              </Link>
            </nav>
          </div>

          {/* Contato & Newsletter */}
          <div className="space-y-6">
            <h3 className="font-heading font-bold text-xl text-foreground">Fale Conosco</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-muted-foreground group hover:text-primary transition-colors duration-300">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform duration-300 font-subheading">(11) 9 8765-4321</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground group hover:text-primary transition-colors duration-300">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform duration-300 font-subheading">contato@bellaaurora.com.br</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground group hover:text-primary transition-colors duration-300">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform duration-300 font-subheading">São Paulo, SP</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-heading font-semibold text-lg text-foreground">Newsletter Exclusiva</h4>
              <p className="text-sm text-muted-foreground leading-relaxed font-body">
                Receba novidades, lançamentos e ofertas especiais da Bella Aurora.
              </p>
              <div className="flex space-x-2">
                <Input
                  placeholder="Seu melhor e-mail"
                  className="flex-1 h-12 rounded-xl border-primary/20 focus:border-primary bg-background/50 backdrop-blur-sm font-body"
                />
                <Button className="bella-aurora-button h-12 px-6 rounded-xl">
                  <Heart className="h-4 w-4 mr-2" />
                  Inscrever
                </Button>
              </div>
              <p className="text-xs text-muted-foreground font-body">
                Sua privacidade é preciosa para nós. Sem spam, apenas beleza.
              </p>
            </div>
          </div>
        </div>

        {/* Benefícios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-primary/20">
          <div className="text-center bella-aurora-card p-6 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 bella-aurora-glow">
              <Truck className="text-white h-8 w-8" />
            </div>
            <h4 className="font-heading font-semibold text-lg mb-2">Frete Grátis</h4>
            <p className="text-muted-foreground text-sm font-body">
              Frete grátis para compras acima de R$ 299 em todo o Brasil
            </p>
          </div>
          
          <div className="text-center bella-aurora-card p-6 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 bella-aurora-glow">
              <Shield className="text-white h-8 w-8" />
            </div>
            <h4 className="font-heading font-semibold text-lg mb-2">Compra Segura</h4>
            <p className="text-muted-foreground text-sm font-body">
              Suas informações protegidas com criptografia SSL
            </p>
          </div>
          
          <div className="text-center bella-aurora-card p-6 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 bella-aurora-glow">
              <Heart className="text-white h-8 w-8" />
            </div>
            <h4 className="font-heading font-semibold text-lg mb-2">Garantia de Qualidade</h4>
            <p className="text-muted-foreground text-sm font-body">
              30 dias para trocar ou devolver com garantia total
            </p>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-center md:text-left font-body">
              &copy; 2024 <span className="font-heading font-semibold bella-aurora-text-gradient">Bella Aurora</span>. 
              Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground font-body">Feito com</span>
              <Heart className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm text-muted-foreground font-body">para você brilhar</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

