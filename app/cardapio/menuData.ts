export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  /** Secondary price line (e.g. wine by the glass) */
  priceSecondary?: string;
  image: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "porcoes-premium",
    name: "Porções Premium",
    icon: "local_fire_department",
    items: [
      {
        name: "Picanha Bovina",
        description: "Com mandioca ou batata",
        price: "R$ 99,90",
        image: "/cardapio/porcoes-premium.png",
      },
      {
        name: "Contra Filé",
        description: "Com mandioca ou batata",
        price: "R$ 79,90",
        image: "/cardapio/porcoes-premium.png",
      },
      {
        name: "Bife Ancho",
        description: "Com mandioca ou batata",
        price: "R$ 139,90",
        image: "/cardapio/porcoes-premium.png",
      },
    ],
  },
  {
    id: "porcoes",
    name: "Porções",
    icon: "restaurant",
    items: [
      {
        name: "Frango à Passarinho Frito",
        price: "R$ 39,90",
        image: "/cardapio/porcoes.png",
      },
      {
        name: "Pastel de Angu Frito",
        price: "R$ 39,90",
        image: "/cardapio/porcoes.png",
      },
      {
        name: "Filé de Tilápia",
        description: "Com batata frita",
        price: "R$ 69,90",
        image: "/cardapio/porcoes.png",
      },
      {
        name: "Fígado Acebolado",
        description: "Com jiló",
        price: "R$ 39,90",
        image: "/cardapio/porcoes.png",
      },
      {
        name: "Batata ou Mandioca Frita",
        description: "Com queijo e bacon",
        price: "R$ 39,90",
        image: "/cardapio/porcoes.png",
      },
      {
        name: "Batata ou Mandioca Frita",
        description: "Porção simples",
        price: "R$ 34,90",
        image: "/cardapio/porcoes.png",
      },
    ],
  },
  {
    id: "cerveja",
    name: "Cerveja 600ml",
    icon: "sports_bar",
    items: [
      {
        name: "Brahma",
        price: "R$ 12,90",
        image: "/cardapio/cerveja.png",
      },
      {
        name: "Original",
        price: "R$ 13,90",
        image: "/cardapio/cerveja.png",
      },
      {
        name: "Heineken",
        price: "R$ 15,90",
        image: "/cardapio/cerveja.png",
      },
    ],
  },
  {
    id: "long-neck",
    name: "Long Neck 330ml",
    icon: "liquor",
    items: [
      {
        name: "Heineken",
        price: "R$ 9,90",
        image: "/cardapio/long-neck.png",
      },
      {
        name: "Corona",
        price: "R$ 9,90",
        image: "/cardapio/long-neck.png",
      },
      {
        name: "Heineken Zero",
        price: "R$ 9,90",
        image: "/cardapio/long-neck.png",
      },
    ],
  },
  {
    id: "chopp",
    name: "Chopp Laut",
    icon: "local_bar",
    items: [
      {
        name: "Chopp 300ml",
        price: "R$ 7,90",
        image: "/cardapio/chopp.png",
      },
      {
        name: "Chopp 500ml",
        price: "R$ 11,90",
        image: "/cardapio/chopp.png",
      },
    ],
  },
  {
    id: "destilados",
    name: "Destilados",
    icon: "wine_bar",
    items: [
      {
        name: "Caipirinha",
        price: "R$ 19,90",
        image: "/cardapio/destilados.png",
      },
      {
        name: "Dose Campari",
        price: "R$ 14,90",
        image: "/cardapio/destilados.png",
      },
      {
        name: "Dose Jack Daniels",
        price: "R$ 24,90",
        image: "/cardapio/destilados.png",
      },
      {
        name: "Dose Black Label",
        price: "R$ 24,90",
        image: "/cardapio/destilados.png",
      },
    ],
  },
  {
    id: "vinhos",
    name: "Carta de Vinhos",
    icon: "local_drink",
    items: [
      {
        name: "San Telmo Argentino Malbec Seco",
        description: "🇦🇷 Argentina",
        price: "Garrafa: R$ 99,90",
        priceSecondary: "Taça: R$ 24,90",
        image:
          "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Concha y Toro Cabernet Sauvignon Meio Seco",
        description: "🇨🇱 Chile",
        price: "Garrafa: R$ 79,90",
        priceSecondary: "Taça: R$ 19,90",
        image:
          "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Concha y Toro Malbec Meio Seco",
        description: "🇨🇱 Chile",
        price: "Garrafa: R$ 79,90",
        priceSecondary: "Taça: R$ 19,90",
        image:
          "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Concha y Toro Spritzer Rosé",
        description: "🇨🇱 Chile",
        price: "Garrafa: R$ 79,90",
        priceSecondary: "Taça: R$ 19,90",
        image:
          "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=600&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "bebidas",
    name: "Bebidas Não Alcoólicas",
    icon: "water_drop",
    items: [
      {
        name: "Suco Lata",
        price: "R$ 7,90",
        image:
          "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Refrigerante Lata",
        price: "R$ 6,90",
        image:
          "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Água Mineral",
        description: "Com ou sem gás",
        price: "R$ 4,90",
        image:
          "https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Água Tônica",
        price: "R$ 7,90",
        image:
          "https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=600&auto=format&fit=crop",
      },
      {
        name: "Energético RedBull 250ml",
        price: "R$ 14,90",
        image:
          "https://images.unsplash.com/photo-1527960471264-932f39eb5846?q=80&w=600&auto=format&fit=crop",
      },
    ],
  },
];
