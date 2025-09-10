export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  categoryName: string;
  price: number;
  originalPrice?: number;
  installments: string;
  description: string;
  fullDescription: string;
  features: string[];
  material: string;
  inStock: boolean;
  featured: boolean;
  images: string[];
  rating?: number;
  reviewCount?: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Anéis",
    slug: "aneis",
    description: "Anéis elegantes para todas as ocasiões",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Brincos",
    slug: "brincos",
    description: "Brincos que realçam sua beleza natural",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Colares",
    slug: "colares",
    description: "Colares que complementam seu estilo único",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Pulseiras",
    slug: "pulseiras",
    description: "Pulseiras com significado e elegância",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop"
  }
];

export const products: Product[] = [
  {
    id: 1,
    name: "Anel Prateado Aparador de Aliança",
    slug: "anel-prateado-aparador-alianca",
    category: "aneis",
    categoryName: "Anéis",
    price: 119.90,
    originalPrice: 119.90,
    installments: "12x de R$ 9,99",
    description: "O Guardião do Seu Amor: Anel Aparador de Aliança, o Brilho que Faltava!",
    fullDescription: "Sua aliança conta uma história de amor. Este aparador foi criado para protegê-la e iluminá-la. Mais do que uma joia, ele é o abraço que envolve seu símbolo mais precioso, realçando a beleza do seu compromisso com um brilho extra de zircônias cravejadas. Use-o para emoldurar sua aliança, como um anel solitário ou em um mix poderoso. Ele é a versatilidade em forma de perfeição.",
    features: [
      "Design Perfeito: Criado para encaixar com elegância ao lado da sua aliança",
      "Brilho Intenso: As pedras de zircônia adicionam um toque de luz",
      "Símbolo de Cuidado: Renovação do visual do seu anel de compromisso"
    ],
    material: "Prata com zircônias",
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop"
    ],
    rating: 4.8,
    reviewCount: 127
  },
  {
    id: 2,
    name: "Brinco Dourado de Pena Cravejada",
    slug: "brinco-dourado-pena-cravejada",
    category: "brincos",
    categoryName: "Brincos",
    price: 279.90,
    originalPrice: 279.90,
    installments: "12x de R$ 23,33",
    description: "Leveza e Glamour em Cada Movimento: Brinco de Pena, a Joia da Sua Liberdade!",
    fullDescription: "Para a mulher que tem a alma livre e o estilo ousado. Este não é apenas um brinco; é uma obra de arte que celebra a leveza e a sofisticação. Cada detalhe da pena é cravejado com zircônias que capturam a luz de forma deslumbrante, transformando um símbolo da natureza em uma declaração de luxo. Sinta o poder de um design único que flui com você.",
    features: [
      "Impacto Visual: Uma peça statement, que eleva qualquer produção",
      "Acabamento impecável: Trabalho de cravação minucioso",
      "Simbolismo Poderoso: Representa leveza, liberdade e coragem"
    ],
    material: "Ouro com zircônias",
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600&h=600&fit=crop"
    ],
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: 3,
    name: "Colar Dourado Chocker de Fita",
    slug: "colar-dourado-chocker-fita",
    category: "colares",
    categoryName: "Colares",
    price: 189.90,
    originalPrice: 189.90,
    installments: "12x de R$ 15,83",
    description: "O Toque de Ouro que Define seu Estilo: Chocker de Fita, Pura Sofisticação!",
    fullDescription: "Minimalista, moderno e impossível de ignorar. O colar chocker de fita é a definição do 'menos é mais'. Sua superfície lisa e polida reflete a luz como um espelho dourado, criando um ponto de luz elegante e sensual no seu colo. É a peça-chave que transita perfeitamente do look de trabalho a uma noite especial, sozinha ou como base para um mix de colares.",
    features: [
      "Elegância Instantânea: Veste o pescoço com modernidade e minimalismo",
      "Brilho Líquido: Design de fita cria efeito de ouro líquido",
      "Versatilidade Máxima: Perfeito sozinho ou para sobreposições"
    ],
    material: "Ouro laminado",
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop"
    ],
    rating: 4.7,
    reviewCount: 156
  },
  {
    id: 4,
    name: "Pulseira Prateada 10 Dez Mandamentos",
    slug: "pulseira-prateada-dez-mandamentos",
    category: "pulseiras",
    categoryName: "Pulseiras",
    price: 149.90,
    originalPrice: 149.90,
    installments: "12x de R$ 12,49",
    description: "Proteção e Fé em Cada Detalhe: Pulseira Dez Mandamentos, um Símbolo no seu Pulso!",
    fullDescription: "Mais do que um acessório, uma armadura de fé. Esta pulseira delicadamente trabalhada carrega em suas medalhas os Dez Mandamentos, transformando seu pulso em um lembrete constante de força, guia e proteção. O acabamento prateado confere a elegância necessária para que você possa carregar seus valores com estilo e devoção, todos os dias.",
    features: [
      "Significado Profundo: Cada medalha representa um pilar de fé e conduta",
      "Design Atemporal: Uma joia clássica que nunca sai de moda",
      "Presente com Propósito: Ideal para presentear com mensagem de amor e fé"
    ],
    material: "Prata com medalhas gravadas",
    inStock: true,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=600&h=600&fit=crop"
    ],
    rating: 4.6,
    reviewCount: 203
  }
];

// Helper functions
export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter(product => product.category === categorySlug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(category => category.slug === slug);
};

export const getAllProducts = (): Product[] => {
  return products;
};

export const getRelatedProducts = (currentProductId: number, categorySlug: string, limit: number = 3): Product[] => {
  return products
    .filter(product => product.id !== currentProductId && product.category === categorySlug)
    .slice(0, limit);
};

