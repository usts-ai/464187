// Types pour l'application First Finance - Espace RF

export interface Formation {
  id: string;
  titre: string;
  description: string;
  date: string;
  heureDebut: string;
  heureFin: string;
  lieu: string;
  places: number;
  placesRestantes: number;
  prix: number;
  formateur: string;
  categorie: string;
  niveau: string;
  tags: string[];
  image: string;
}

export interface Entreprise {
  id: string;
  nom: string;
  adresse: string;
  codePostal: string;
  ville: string;
  pays: string;
  telephone: string;
  email: string;
  siret: string;
  nombreEmployes: number;
  inscriptions: number;
}

export interface Contact {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  fonction: string;
  entrepriseId: string;
}

export interface Notification {
  id: string;
  titre: string;
  message: string;
  date: string;
  lue: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Inscription {
  id: string;
  formationId: string;
  contactId: string;
  dateInscription: string;
  statut: 'en attente' | 'confirmée' | 'annulée';
  commentaire?: string;
}

export interface StatistiquesGlobales {
  totalFormations: number;
  inscriptionsEnCours: number;
  formationsAVenir: number;
  formationsPassees: number;
  totalInscrits: number;
  tauxRemplissage: number;
}

export interface EventCalendrier {
  id: string;
  title: string;
  start: string;
  end: string;
  formationId: string;
  color?: string;
}

export interface PanierItem {
  id: string;
  formation: Formation;
  contact?: Contact;
}

export interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  lightText: string;
  lightBackground: string;
}
