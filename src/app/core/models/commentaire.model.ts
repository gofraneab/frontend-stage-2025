export interface Commentaire {
  id?: number;
  contenu: string;
  auteur: string;
  date?: Date;
  tacheId?: number;
}
