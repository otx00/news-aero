import { Article, Magazine, User, Category, Region, PreferenceOption } from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    firstName: 'Jean',
    lastName: 'Kouassi',
    email: 'jean.kouassi@example.com',
    country: 'Côte d\'Ivoire',
    phone: '+225 07 00 00 00',
    subscription: {
      type: 'premium',
      expiresAt: '2025-12-31',
    },
    preferences: {
      categories: ['airlines', 'airports'],
      regions: ['west', 'central'],
      language: 'fr',
      notifications: true,
    },
  },
];

// Mock Categories
export const mockCategories: Category[] = [
  { id: 'airlines', name: 'Airlines', icon: '✈️', color: '#0057B8' },
  { id: 'airports', name: 'Aéroports', icon: '🛫', color: '#10B981' },
  { id: 'bizjets', name: 'Bizjets', icon: '🛩️', color: '#8B5CF6' },
  { id: 'institutions', name: 'Institutions', icon: '🏛️', color: '#EF4444' },
  { id: 'formations', name: 'Formations', icon: '🎓', color: '#F59E0B' },
  { id: 'accords', name: 'Accords aériens', icon: '📋', color: '#3B82F6' },
  { id: 'quotes', name: 'Ils ont dit', icon: '💬', color: '#6366F1' },
  { id: 'onthisday', name: 'Ce jour-là', icon: '📅', color: '#EC4899' },
];

// Mock Regions
export const mockRegions: Region[] = [
  {
    id: 'central',
    name: 'Afrique centrale',
    countries: ['Cameroun', 'Gabon', 'RDC', 'Congo', 'Tchad', 'RCA'],
  },
  {
    id: 'west',
    name: 'Afrique de l\'Ouest',
    countries: ['Côte d\'Ivoire', 'Sénégal', 'Nigeria', 'Ghana', 'Bénin', 'Togo', 'Mali'],
  },
  {
    id: 'east',
    name: 'Afrique de l\'Est',
    countries: ['Kenya', 'Éthiopie', 'Tanzanie', 'Ouganda', 'Rwanda'],
  },
  {
    id: 'south',
    name: 'Afrique du Sud',
    countries: ['Afrique du Sud', 'Namibie', 'Botswana', 'Zimbabwe'],
  },
  {
    id: 'north',
    name: 'Afrique du Nord',
    countries: ['Maroc', 'Algérie', 'Tunisie', 'Égypte', 'Libye'],
  },
  {
    id: 'all',
    name: 'Toute l\'Afrique',
    countries: [],
  },
];

// Mock Preference Options
export const mockPreferenceOptions: PreferenceOption[] = [
  { id: 'airlines', label: 'Airlines', icon: '✈️' },
  { id: 'airports', label: 'Aéroports', icon: '🛫' },
  { id: 'bizjets', label: 'Bizjets Actu', icon: '🛩️' },
  { id: 'institutions', label: 'Institutions', icon: '🏛️' },
  { id: 'formations', label: 'Formations', icon: '🎓' },
  { id: 'accords', label: 'Accords aériens', icon: '📋' },
  { id: 'allregions', label: 'Toutes les régions', icon: '🌍' },
  { id: 'quotes', label: 'Ils ont dit', icon: '💬' },
  { id: 'onthisday', label: 'Ce jour-là', icon: '📅' },
];

// Mock Articles
export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Air Côte d\'Ivoire reçoit son quatrième Airbus A320neo',
    summary: 'La compagnie nationale ivoirienne renforce sa flotte avec l\'arrivée d\'un nouvel appareil.',
    content: 'Air Côte d\'Ivoire continue son expansion avec la réception de son quatrième Airbus A320neo. Cet appareil de dernière génération permettra à la compagnie de renforcer ses liaisons régionales et d\'améliorer son service à la clientèle. Le nouvel avion est équipé de 150 sièges et offre une consommation de carburant réduite de 15% par rapport aux modèles précédents.',
    images: ['https://via.placeholder.com/1200x628/0057B8/FFFFFF?text=Air+Cote+d%27Ivoire+A320neo'],
    tags: ['Air Côte d\'Ivoire', 'Airbus', 'A320neo', 'Flotte'],
    category: 'airlines',
    region: 'west',
    country: 'Côte d\'Ivoire',
    publishedAt: '2025-10-14T10:30:00Z',
    author: 'Kouadio Mensah',
    popularityScore: 95,
  },
  {
    id: '2',
    title: 'Ethiopian Airlines étend son réseau en Afrique de l\'Ouest',
    summary: 'La compagnie éthiopienne annonce trois nouvelles destinations dans la sous-région.',
    content: 'Ethiopian Airlines, le plus grand transporteur africain, annonce l\'ouverture de trois nouvelles liaisons en Afrique de l\'Ouest. Les nouvelles destinations incluent Conakry, Freetown et Monrovia. Ces routes seront opérées avec des Boeing 737-800 et débuteront en décembre 2025.',
    images: ['https://via.placeholder.com/1200x628/10B981/FFFFFF?text=Ethiopian+Airlines'],
    tags: ['Ethiopian Airlines', 'Expansion', 'Afrique de l\'Ouest'],
    category: 'airlines',
    region: 'west',
    country: 'Guinée',
    publishedAt: '2025-10-14T08:15:00Z',
    author: 'Amina Diallo',
    popularityScore: 88,
  },
  {
    id: '3',
    title: 'L\'aéroport de Lagos entame sa modernisation',
    summary: 'Un projet de 500 millions de dollars pour transformer l\'infrastructure aéroportuaire nigériane.',
    content: 'L\'aéroport international Murtala Muhammed de Lagos lance un vaste programme de modernisation. Ce projet pharaonique de 500 millions de dollars comprendra la construction d\'un nouveau terminal, l\'extension des pistes et l\'amélioration des systèmes de sécurité. Les travaux devraient durer 3 ans.',
    images: ['https://via.placeholder.com/1200x628/8B5CF6/FFFFFF?text=Lagos+Airport'],
    tags: ['Lagos', 'Aéroport', 'Modernisation', 'Infrastructure'],
    category: 'airports',
    region: 'west',
    country: 'Nigeria',
    publishedAt: '2025-10-13T16:45:00Z',
    author: 'Chukwudi Okonkwo',
    popularityScore: 92,
  },
  {
    id: '4',
    title: 'Royal Air Maroc commande 10 Boeing 787 Dreamliner',
    summary: 'La compagnie marocaine investit dans une flotte long-courrier moderne.',
    content: 'Royal Air Maroc a finalisé une commande de 10 Boeing 787-9 Dreamliner d\'une valeur de 2,8 milliards de dollars. Ces appareils remplaceront progressivement les Boeing 767 et permettront d\'ouvrir de nouvelles liaisons intercontinentales. Les premières livraisons sont prévues pour 2026.',
    images: ['https://via.placeholder.com/1200x628/EF4444/FFFFFF?text=Royal+Air+Maroc+787'],
    tags: ['Royal Air Maroc', 'Boeing', '787', 'Commande'],
    category: 'airlines',
    region: 'north',
    country: 'Maroc',
    publishedAt: '2025-10-13T14:20:00Z',
    author: 'Fatima Zahra',
    popularityScore: 85,
  },
  {
    id: '5',
    title: 'Formation : Nouvelle académie de pilotage à Nairobi',
    summary: 'Kenya Airways inaugure son centre de formation de pointe.',
    content: 'Kenya Airways a inauguré sa nouvelle académie de formation au pilotage à Nairobi. Le centre, équipé de simulateurs de vol dernière génération, formera jusqu\'à 200 pilotes par an. Cette initiative vise à répondre à la demande croissante de pilotes qualifiés en Afrique de l\'Est.',
    images: ['https://via.placeholder.com/1200x628/F59E0B/FFFFFF?text=Flight+Academy+Nairobi'],
    tags: ['Formation', 'Kenya Airways', 'Pilotes', 'Nairobi'],
    category: 'formations',
    region: 'east',
    country: 'Kenya',
    publishedAt: '2025-10-12T11:00:00Z',
    author: 'James Mwangi',
    popularityScore: 78,
  },
  {
    id: '6',
    title: 'Accord de ciel ouvert entre la CEDEAO et l\'UE',
    summary: 'Un pas historique vers la libéralisation du transport aérien.',
    content: 'La CEDEAO et l\'Union Européenne ont signé un accord de ciel ouvert historique. Cet accord facilitera les liaisons aériennes entre l\'Afrique de l\'Ouest et l\'Europe, réduira les coûts et stimulera le tourisme. L\'accord entrera en vigueur en janvier 2026.',
    images: ['https://via.placeholder.com/1200x628/3B82F6/FFFFFF?text=CEDEAO+EU+Agreement'],
    tags: ['CEDEAO', 'UE', 'Ciel ouvert', 'Accord'],
    category: 'accords',
    region: 'west',
    country: 'Toute l\'Afrique',
    publishedAt: '2025-10-11T09:30:00Z',
    author: 'Marie-Claire Touré',
    popularityScore: 90,
  },
  {
    id: '7',
    title: 'Le marché des jets privés explose en Afrique',
    summary: 'Une croissance de 35% en 2024 selon les experts.',
    content: 'Le marché africain des jets privés connaît une croissance exceptionnelle. Avec une augmentation de 35% des vols en 2024, l\'Afrique devient un marché clé pour les opérateurs de bizjets. Les principales routes concernent Johannesburg, Lagos, Nairobi et Le Caire.',
    images: ['https://via.placeholder.com/1200x628/6366F1/FFFFFF?text=Private+Jets+Africa'],
    tags: ['Bizjets', 'Aviation d\'affaires', 'Croissance'],
    category: 'bizjets',
    region: 'all',
    country: 'Toute l\'Afrique',
    publishedAt: '2025-10-10T15:20:00Z',
    author: 'André Mbala',
    popularityScore: 82,
  },
  {
    id: '8',
    title: 'OACI : Nouvelles normes de sécurité pour l\'Afrique',
    summary: 'L\'organisation internationale renforce les exigences de sécurité.',
    content: 'L\'Organisation de l\'Aviation Civile Internationale (OACI) a publié de nouvelles normes de sécurité spécifiquement adaptées aux défis africains. Ces normes couvrent la maintenance, la formation et les opérations aériennes. Les États membres ont 18 mois pour se conformer.',
    images: ['https://via.placeholder.com/1200x628/EC4899/FFFFFF?text=ICAO+Safety+Standards'],
    tags: ['OACI', 'Sécurité', 'Normes', 'Réglementation'],
    category: 'institutions',
    region: 'all',
    country: 'International',
    publishedAt: '2025-10-09T13:45:00Z',
    author: 'Sophie Kamara',
    popularityScore: 75,
  },
];

// Mock Magazines
export const mockMagazines: Magazine[] = [
  {
    id: '1',
    title: 'NEWS AERO Magazine - Octobre 2025',
    description: 'Dossier spécial : L\'aviation africaine face aux défis climatiques. Interview exclusive du DG d\'Ethiopian Airlines.',
    issueDate: '2025-10-01',
    coverImage: 'https://via.placeholder.com/800x1200/0057B8/FFFFFF?text=NEWS+AERO+Oct+2025',
    pdfUrl: 'https://example.com/magazine-oct-2025.pdf',
    pages: 64,
  },
  {
    id: '2',
    title: 'NEWS AERO Magazine - Septembre 2025',
    description: 'Les nouvelles routes aériennes en Afrique. Focus sur le marché du fret aérien.',
    issueDate: '2025-09-01',
    coverImage: 'https://via.placeholder.com/800x1200/10B981/FFFFFF?text=NEWS+AERO+Sept+2025',
    pdfUrl: 'https://example.com/magazine-sept-2025.pdf',
    pages: 58,
  },
  {
    id: '3',
    title: 'NEWS AERO Magazine - Août 2025',
    description: 'Dossier spécial : La formation aéronautique en Afrique. Top 10 des compagnies africaines.',
    issueDate: '2025-08-01',
    coverImage: 'https://via.placeholder.com/800x1200/8B5CF6/FFFFFF?text=NEWS+AERO+Aug+2025',
    pdfUrl: 'https://example.com/magazine-aug-2025.pdf',
    pages: 72,
  },
];

// Helper function to filter articles
export const filterArticles = (
  articles: Article[],
  filters: {
    category?: string;
    region?: string;
    country?: string;
    searchTerm?: string;
  }
): Article[] => {
  return articles.filter((article) => {
    if (filters.category && article.category !== filters.category) return false;
    if (filters.region && article.region !== filters.region && filters.region !== 'all') return false;
    if (filters.country && article.country !== filters.country) return false;
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      return (
        article.title.toLowerCase().includes(term) ||
        article.summary.toLowerCase().includes(term) ||
        article.content.toLowerCase().includes(term) ||
        article.tags.some((tag) => tag.toLowerCase().includes(term))
      );
    }
    return true;
  });
};

// Helper function to get articles by popularity
export const getPopularArticles = (articles: Article[], limit: number = 5): Article[] => {
  return [...articles].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, limit);
};

// Helper function to get recent articles
export const getRecentArticles = (articles: Article[], limit: number = 5): Article[] => {
  return [...articles]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
};

