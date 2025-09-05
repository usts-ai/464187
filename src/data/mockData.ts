import { Formation, Entreprise, Contact, Notification, Inscription, StatistiquesGlobales, EventCalendrier } from '../types';

// Données mockées pour l'entreprise
export const entreprise: Entreprise = {
  id: 'ent-001',
  nom: 'Société Générale',
  adresse: '29 Boulevard Haussmann',
  codePostal: '75009',
  ville: 'Paris',
  pays: 'France',
  telephone: '01 42 14 20 00',
  email: 'contact@societegenerale.fr',
  siret: '552 120 222 00013',
  nombreEmployes: 138000,
  inscriptions: 15
};

// Données mockées pour les formations
export const formations: Formation[] = [
  {
    id: 'form-001',
    titre: 'Finance d\'entreprise avancée',
    description: 'Cette formation vous permettra de maîtriser les concepts avancés de la finance d\'entreprise, incluant l\'analyse des flux financiers, la gestion de trésorerie et l\'optimisation du bilan.',
    date: '2025-10-15',
    heureDebut: '09:00',
    heureFin: '17:00',
    lieu: 'First Finance Paris',
    places: 20,
    placesRestantes: 8,
    prix: 1450,
    formateur: 'Jean Dupont',
    categorie: 'Finance',
    niveau: 'Avancé',
    tags: ['finance', 'entreprise', 'gestion'],
    image: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'form-002',
    titre: 'Analyse des risques bancaires',
    description: 'Formation complète sur l\'analyse et la gestion des risques bancaires, incluant les risques de crédit, de marché et opérationnels.',
    date: '2025-11-05',
    heureDebut: '09:30',
    heureFin: '17:30',
    lieu: 'First Finance Lyon',
    places: 15,
    placesRestantes: 4,
    prix: 1650,
    formateur: 'Sophie Martin',
    categorie: 'Risques',
    niveau: 'Expert',
    tags: ['risques', 'banque', 'analyse'],
    image: 'https://images.pexels.com/photos/7788006/pexels-photo-7788006.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'form-003',
    titre: 'Conformité et réglementation bancaire',
    description: 'Découvrez les dernières évolutions réglementaires du secteur bancaire et financier, et leurs implications opérationnelles.',
    date: '2025-11-20',
    heureDebut: '09:00',
    heureFin: '16:30',
    lieu: 'First Finance Paris',
    places: 25,
    placesRestantes: 12,
    prix: 1200,
    formateur: 'Alexandre Leroux',
    categorie: 'Réglementation',
    niveau: 'Intermédiaire',
    tags: ['conformité', 'réglementation', 'banque'],
    image: 'https://images.pexels.com/photos/5849559/pexels-photo-5849559.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'form-004',
    titre: 'Gestion de portefeuille et stratégies d\'investissement',
    description: 'Formez-vous aux techniques modernes de gestion de portefeuille et d\'allocation d\'actifs pour optimiser vos stratégies d\'investissement.',
    date: '2025-12-03',
    heureDebut: '09:30',
    heureFin: '17:00',
    lieu: 'First Finance Bordeaux',
    places: 18,
    placesRestantes: 9,
    prix: 1550,
    formateur: 'Claire Dubois',
    categorie: 'Investissement',
    niveau: 'Avancé',
    tags: ['portefeuille', 'investissement', 'stratégie'],
    image: 'https://images.pexels.com/photos/6802042/pexels-photo-6802042.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'form-005',
    titre: 'Transformation digitale des services financiers',
    description: 'Cette formation vous permettra de comprendre les enjeux de la transformation digitale dans le secteur financier et d\'acquérir les compétences nécessaires pour mener ce changement.',
    date: '2025-12-12',
    heureDebut: '09:00',
    heureFin: '16:30',
    lieu: 'First Finance Paris',
    places: 20,
    placesRestantes: 15,
    prix: 1350,
    formateur: 'Marc Lefevre',
    categorie: 'Digital',
    niveau: 'Intermédiaire',
    tags: ['digital', 'transformation', 'fintech'],
    image: 'https://images.pexels.com/photos/5926389/pexels-photo-5926389.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
];

// Données mockées pour les contacts
export const contacts: Contact[] = [
  {
    id: 'cont-001',
    nom: 'Moreau',
    prenom: 'Philippe',
    email: 'p.moreau@societegenerale.fr',
    telephone: '01 45 67 89 10',
    fonction: 'Responsable Formation',
    entrepriseId: 'ent-001'
  },
  {
    id: 'cont-002',
    nom: 'Leroy',
    prenom: 'Catherine',
    email: 'c.leroy@societegenerale.fr',
    telephone: '01 45 67 89 11',
    fonction: 'Chargée de Formation',
    entrepriseId: 'ent-001'
  },
  {
    id: 'cont-003',
    nom: 'Petit',
    prenom: 'François',
    email: 'f.petit@societegenerale.fr',
    telephone: '01 45 67 89 12',
    fonction: 'Directeur des Ressources Humaines',
    entrepriseId: 'ent-001'
  }
];

// Données mockées pour les notifications
export const notifications: Notification[] = [
  {
    id: 'notif-001',
    titre: 'Confirmation d\'inscription',
    message: 'Votre inscription à la formation "Finance d\'entreprise avancée" a bien été prise en compte.',
    date: '2025-09-01T10:30:00',
    lue: false,
    type: 'success'
  },
  {
    id: 'notif-002',
    titre: 'Nouvelle formation disponible',
    message: 'Une nouvelle formation "Intelligence Artificielle dans la Finance" est désormais disponible.',
    date: '2025-09-03T14:15:00',
    lue: false,
    type: 'info'
  },
  {
    id: 'notif-003',
    titre: 'Rappel de formation',
    message: 'La formation "Analyse des risques bancaires" aura lieu dans 3 jours. N\'oubliez pas de préparer vos documents.',
    date: '2025-09-02T09:45:00',
    lue: true,
    type: 'warning'
  },
  {
    id: 'notif-004',
    titre: 'Annulation de session',
    message: 'La session du 25 septembre de la formation "Conformité RGPD" a été annulée. Veuillez contacter votre conseiller pour plus d\'informations.',
    date: '2025-09-01T16:20:00',
    lue: false,
    type: 'error'
  }
];

// Données mockées pour les inscriptions
export const inscriptions: Inscription[] = [
  {
    id: 'insc-001',
    formationId: 'form-001',
    contactId: 'cont-001',
    dateInscription: '2025-08-20',
    statut: 'confirmée'
  },
  {
    id: 'insc-002',
    formationId: 'form-002',
    contactId: 'cont-002',
    dateInscription: '2025-08-25',
    statut: 'confirmée'
  },
  {
    id: 'insc-003',
    formationId: 'form-003',
    contactId: 'cont-003',
    dateInscription: '2025-08-30',
    statut: 'en attente',
    commentaire: 'En attente de validation budgétaire'
  }
];

// Données mockées pour les statistiques globales
export const statistiquesGlobales: StatistiquesGlobales = {
  totalFormations: 24,
  inscriptionsEnCours: 8,
  formationsAVenir: 15,
  formationsPassees: 9,
  totalInscrits: 156,
  tauxRemplissage: 78
};

// Données mockées pour le calendrier
export const evenementsCalendrier: EventCalendrier[] = [
  {
    id: 'event-001',
    title: 'Finance d\'entreprise avancée',
    start: '2025-10-15T09:00:00',
    end: '2025-10-15T17:00:00',
    formationId: 'form-001',
    color: '#0055A4'
  },
  {
    id: 'event-002',
    title: 'Analyse des risques bancaires',
    start: '2025-11-05T09:30:00',
    end: '2025-11-05T17:30:00',
    formationId: 'form-002',
    color: '#0055A4'
  },
  {
    id: 'event-003',
    title: 'Conformité et réglementation bancaire',
    start: '2025-11-20T09:00:00',
    end: '2025-11-20T16:30:00',
    formationId: 'form-003',
    color: '#0055A4'
  },
  {
    id: 'event-004',
    title: 'Gestion de portefeuille et stratégies d\'investissement',
    start: '2025-12-03T09:30:00',
    end: '2025-12-03T17:00:00',
    formationId: 'form-004',
    color: '#0055A4'
  },
  {
    id: 'event-005',
    title: 'Transformation digitale des services financiers',
    start: '2025-12-12T09:00:00',
    end: '2025-12-12T16:30:00',
    formationId: 'form-005',
    color: '#0055A4'
  }
];

// Données pour les graphiques
export const donneesInscriptionsParMois = [
  { mois: 'Jan', inscriptions: 8 },
  { mois: 'Fév', inscriptions: 12 },
  { mois: 'Mar', inscriptions: 15 },
  { mois: 'Avr', inscriptions: 10 },
  { mois: 'Mai', inscriptions: 14 },
  { mois: 'Juin', inscriptions: 20 },
  { mois: 'Juil', inscriptions: 25 },
  { mois: 'Août', inscriptions: 18 },
  { mois: 'Sep', inscriptions: 22 },
  { mois: 'Oct', inscriptions: 0 },
  { mois: 'Nov', inscriptions: 0 },
  { mois: 'Déc', inscriptions: 0 }
];

export const donneesFormationsParCategorie = [
  { categorie: 'Finance', nombre: 8 },
  { categorie: 'Risques', nombre: 5 },
  { categorie: 'Réglementation', nombre: 4 },
  { categorie: 'Investissement', nombre: 3 },
  { categorie: 'Digital', nombre: 4 }
];

// Thème de l'application
export const theme = {
  primary: '#002D62',
  secondary: '#333333',
  accent: '#00AEEF',
  background: '#FFFFFF',
  text: '#333333',
  lightText: '#666666',
  lightBackground: '#F5F8FA'
};
