export interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: string;
  projets?: { id: number; nom: string }[]; // Liste des projets assignés
}