export interface Tache {
  id?: number;
  titre: string;
  description: string;
  statut: string;
  priorite: 'FAIBLE' | 'MOYENNE' | 'FORTE'; // 👈 important
}
