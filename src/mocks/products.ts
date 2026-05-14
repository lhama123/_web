export const portfolioCategories = [
  { id: 'all', label: 'All Products' },
  { id: 'freezers', label: 'Freezers e Conservadores' },
  { id: 'beverage', label: 'Expositores Bebidas' },
  { id: 'icecream', label: 'Freezers Sorvetes' },
  { id: 'beer', label: 'Cervejeiras' },
];

export const portfolioSegments = [
  {
    id: 'freezers',
    label: 'Freezers e Conservadores',
    index: '01',
    tagline: 'seg_freezers_tagline',
    description: 'seg_freezers_desc',
    ambientImage: 'https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/f2bc30af-d520-4bd1-ae29-697f038a3c0c_freezers-conservadores.webp?v=a6c904afc3c77ad6d2014a98b5cb881e',
    products: [
      {
        id: 1,
        name: 'Freezer Horizontal VF40',
        capacity: '400L',
        temp: '-18°C / -22°C',
        image: 'https://readdy.ai/api/search-image?query=modern%20commercial%20horizontal%20chest%20freezer%20white%20stainless%20steel%20clean%20minimalist%20product%20photography%20pure%20white%20background%20professional%20studio%20shot%20refrigeration%20equipment%20industrial%20design%20front%20view&width=500&height=600&seq=1&orientation=portrait',
      },
      {
        id: 2,
        name: 'Freezer Vertical VV25',
        capacity: '250L',
        temp: '-18°C / -22°C',
        image: 'https://readdy.ai/api/search-image?query=commercial%20upright%20glass%20door%20freezer%20vertical%20display%20refrigerator%20stainless%20steel%20frame%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20retail%20equipment%20front%20view%20tall%20unit&width=500&height=600&seq=2&orientation=portrait',
      },
    ],
  },
  {
    id: 'beverage',
    label: 'Expositores Bebidas',
    index: '02',
    tagline: 'seg_beverage_tagline',
    description: 'seg_beverage_desc',
    ambientImage: 'https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/1b7d5c07-3cad-4487-8023-ca6a92ec08e8_expositores-de-bebidas.webp?v=1df950cd51380629030c19567e512808',
    products: [
      {
        id: 3,
        name: 'Cooler Bebidas CB35',
        capacity: '350L',
        temp: '+2°C / +8°C',
        image: 'https://readdy.ai/api/search-image?query=commercial%20beverage%20cooler%20glass%20door%20refrigerator%20drinks%20display%20stainless%20steel%20modern%20design%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20cold%20drinks%20retail%20front%20view%20tall%20unit&width=500&height=600&seq=3&orientation=portrait',
      },
      {
        id: 4,
        name: 'Cooler Slim CS18',
        capacity: '180L',
        temp: '+2°C / +8°C',
        image: 'https://readdy.ai/api/search-image?query=slim%20narrow%20commercial%20beverage%20cooler%20refrigerator%20glass%20door%20modern%20minimalist%20design%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20cold%20drinks%20display%20unit%20front%20view%20tall&width=500&height=600&seq=4&orientation=portrait',
      },
    ],
  },
  {
    id: 'icecream',
    label: 'Freezers Sorvetes',
    index: '03',
    tagline: 'seg_icecream_tagline',
    description: 'seg_icecream_desc',
    ambientImage: 'https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/532aed31-c02d-463f-91ef-2477d2ec6fa5_freezers-sorvetes.webp?v=b0a5c5a5403a68136bcf345bef26f113',
    products: [
      {
        id: 5,
        name: 'Expositor Sorvetes ES30',
        capacity: '300L',
        temp: '-14°C / -18°C',
        image: 'https://readdy.ai/api/search-image?query=commercial%20ice%20cream%20display%20case%20open%20top%20curved%20glass%20freezer%20white%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20gelato%20display%20refrigeration%20equipment%20modern%20design%20front%20view&width=500&height=600&seq=5&orientation=portrait',
      },
      {
        id: 6,
        name: 'Expositor Premium EP45',
        capacity: '450L',
        temp: '-14°C / -18°C',
        image: 'https://readdy.ai/api/search-image?query=premium%20curved%20glass%20ice%20cream%20gelato%20display%20showcase%20freezer%20commercial%20refrigeration%20white%20stainless%20steel%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20modern%20design%20front%20view&width=500&height=600&seq=6&orientation=portrait',
      },
    ],
  },
  {
    id: 'beer',
    label: 'Cervejeiras',
    index: '04',
    tagline: 'seg_beer_tagline',
    description: 'seg_beer_desc',
    ambientImage: 'https://storage.readdy-site.link/project_files/554dacc2-34de-4670-8784-a06bb50e5516/c66f4557-1d73-419d-b2a8-cdd451a4dac1_cervejeiras.webp?v=3458fb7f55389a8ae58a903d36d60278',
    products: [
      {
        id: 7,
        name: 'BeerMaxx BM40',
        capacity: '400L',
        temp: '+2°C / +5°C',
        image: 'https://readdy.ai/api/search-image?query=commercial%20beer%20cooler%20refrigerator%20glass%20door%20branded%20display%20unit%20stainless%20steel%20modern%20design%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20cold%20beer%20retail%20equipment%20front%20view%20tall&width=500&height=600&seq=7&orientation=portrait',
      },
      {
        id: 8,
        name: 'BeerMaxx Tower BT55',
        capacity: '550L',
        temp: '+1°C / +5°C',
        image: 'https://readdy.ai/api/search-image?query=tall%20tower%20commercial%20beer%20cooler%20refrigerator%20dual%20glass%20door%20premium%20branded%20display%20stainless%20steel%20modern%20design%20pure%20white%20background%20professional%20product%20photography%20studio%20lighting%20cold%20beer%20retail%20front%20view%20tall%20unit&width=500&height=600&seq=8&orientation=portrait',
      },
    ],
  },
];

export const portfolioProducts = portfolioSegments.flatMap((s) =>
  s.products.map((p) => ({ ...p, category: s.id, description: s.description }))
);

export const solutions = [
  {
    icon: 'ri-store-2-line',
    titleKey: 'sol_retail_title',
    descKey: 'sol_retail_desc',
    stat: '+12,000',
    statLabelKey: 'sol_retail_stat',
  },
  {
    icon: 'ri-restaurant-line',
    titleKey: 'sol_food_title',
    descKey: 'sol_food_desc',
    stat: '+8,500',
    statLabelKey: 'sol_food_stat',
  },
  {
    icon: 'ri-building-line',
    titleKey: 'sol_dist_title',
    descKey: 'sol_dist_desc',
    stat: '+3,200',
    statLabelKey: 'sol_dist_stat',
  },
  {
    icon: 'ri-cup-line',
    titleKey: 'sol_bev_title',
    descKey: 'sol_bev_desc',
    stat: '+200',
    statLabelKey: 'sol_bev_stat',
  },
  {
    icon: 'ri-temp-cold-line',
    titleKey: 'sol_ice_title',
    descKey: 'sol_ice_desc',
    stat: '+5,000',
    statLabelKey: 'sol_ice_stat',
  },
  {
    icon: 'ri-bar-chart-box-line',
    titleKey: 'sol_b2b_title',
    descKey: 'sol_b2b_desc',
    stat: '98%',
    statLabelKey: 'sol_b2b_stat',
  },
];

export const ctaProducts = [
  {
    id: 1,
    name: 'Freezer VF40',
    category: 'Freezers',
    price: 'R$ 4.890',
    image: 'https://readdy.ai/api/search-image?query=modern%20commercial%20horizontal%20chest%20freezer%20white%20clean%20minimalist%20product%20photography%20on%20very%20light%20warm%20beige%20background%20professional%20studio%20shot%20refrigeration%20equipment%20top%20view%20angle&width=400&height=400&seq=9&orientation=squarish',
  },
  {
    id: 2,
    name: 'Cooler CB35',
    category: 'Beverage Coolers',
    price: 'R$ 3.290',
    image: 'https://readdy.ai/api/search-image?query=commercial%20beverage%20cooler%20glass%20door%20refrigerator%20drinks%20display%20modern%20design%20very%20light%20warm%20beige%20background%20professional%20product%20photography%20studio%20lighting%20cold%20drinks%20retail%20front%20view&width=400&height=400&seq=10&orientation=squarish',
  },
  {
    id: 3,
    name: 'BeerMaxx BM40',
    category: 'Beer Coolers',
    price: 'R$ 5.490',
    image: 'https://readdy.ai/api/search-image?query=commercial%20beer%20cooler%20refrigerator%20glass%20door%20branded%20display%20unit%20modern%20design%20very%20light%20warm%20beige%20background%20professional%20product%20photography%20studio%20lighting%20cold%20beer%20retail%20front%20view&width=400&height=400&seq=11&orientation=squarish',
  },
  {
    id: 4,
    name: 'Expositor ES30',
    category: 'Ice Cream Display',
    price: 'R$ 6.190',
    image: 'https://readdy.ai/api/search-image?query=commercial%20ice%20cream%20display%20case%20open%20top%20curved%20glass%20freezer%20very%20light%20warm%20beige%20background%20professional%20product%20photography%20studio%20lighting%20gelato%20display%20refrigeration%20equipment%20front%20view&width=400&height=400&seq=12&orientation=squarish',
  },
];