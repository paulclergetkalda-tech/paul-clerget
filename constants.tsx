
import { Profile, Article, Opportunity } from './types';

export const MOCK_PROFILES: Profile[] = [
  { id: '1', firstName: 'Alice', lastName: 'Dubois', age: 24, city: 'Paris', business: 'Eco-Tech', type: 'SaaS', photo: 'https://picsum.photos/seed/alice/200' },
  { id: '2', firstName: 'Marc', lastName: 'Lefebvre', age: 28, city: 'Lyon', business: 'Green Cycle', type: 'Mobilité', photo: 'https://picsum.photos/seed/marc/200' },
  { id: '3', firstName: 'Julie', lastName: 'Moreau', age: 22, city: 'Paris', business: 'Artisana', type: 'E-commerce', photo: 'https://picsum.photos/seed/julie/200' },
  { id: '4', firstName: 'Thomas', lastName: 'Petit', age: 26, city: 'Bordeaux', business: 'DataInsight', type: 'Consulting', photo: 'https://picsum.photos/seed/thomas/200' },
  { id: '5', firstName: 'Sarah', lastName: 'Benali', age: 25, city: 'Marseille', business: 'Solaris', type: 'Energie', photo: 'https://picsum.photos/seed/sarah/200' },
  { id: '6', firstName: 'Kevin', lastName: 'Roux', age: 29, city: 'Lille', business: 'FoodieBox', type: 'Food', photo: 'https://picsum.photos/seed/kevin/200' },
  { id: '7', firstName: 'Emma', lastName: 'Guerin', age: 23, city: 'Nantes', business: 'Healthify', type: 'Sante', photo: 'https://picsum.photos/seed/emma/200' },
  { id: '8', firstName: 'Antoine', lastName: 'Vidal', age: 27, city: 'Paris', business: 'FinBridge', type: 'Fintech', photo: 'https://picsum.photos/seed/antoine/200' },
  { id: '9', firstName: 'Lea', lastName: 'Fontaine', age: 24, city: 'Toulouse', business: 'SkyWatch', type: 'Aerospace', photo: 'https://picsum.photos/seed/lea/200' },
  { id: '10', firstName: 'Nicolas', lastName: 'Simon', age: 30, city: 'Lyon', business: 'LogiFlow', type: 'Logistique', photo: 'https://picsum.photos/seed/nicolas/200' },
];

export const MOCK_NEWS: Article[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `${i + 1}`,
  title: `Succès de l'entrepreneuriat : Leçon ${i + 1}`,
  date: `2024-05-${10 + i}`,
  summary: "Découvrez comment les alumni de Fusion Jeunesse transforment leurs idées en entreprises rentables.",
  tags: ['Stratégie', 'Fusion Jeunesse'],
  content: "Contenu complet réservé aux membres Plus. L'article traite de l'importance du réseau...",
  image: `https://picsum.photos/seed/news${i}/600/400`
}));

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  { id: '1', title: 'Pitch Night Paris', date: '2024-06-15', city: 'Paris', location: 'Station F', type: 'pitch', description: 'Présentez votre projet devant des investisseurs.', link: '#' },
  { id: '2', title: 'Meetup Tech & Green', date: '2024-06-20', city: 'Lyon', location: 'Le H7', type: 'meetup', description: 'Échangez sur l\'avenir de l\'écologie tech.', link: '#' },
  { id: '3', title: 'Coworking Day', date: '2024-06-22', city: 'Bordeaux', location: 'Mama Works', type: 'coworking', description: 'Venez travailler ensemble.', link: '#' },
  { id: '4', title: 'Atelier Marketing', date: '2024-07-05', city: 'Paris', location: 'Wework', type: 'meetup', description: 'Apprenez à scaler votre business.', link: '#' },
  { id: '5', title: 'Demo Day Hiver', date: '2024-12-01', city: 'Marseille', location: 'CMA CGM', type: 'pitch', description: 'La grande finale de l\'incubateur.', link: '#' },
];
