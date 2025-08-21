import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Commentaire } from 'src/app/core/models/commentaire.model';

@Injectable({
  providedIn: 'root'
})
export class CommentaireService {
  private apiUrl = 'http://localhost:8082/api/commentaires';

  constructor(private http: HttpClient) {}

  getCommentairesByTache(tacheId: number): Observable<Commentaire[]> {
    return this.http.get<Commentaire[]>(`${this.apiUrl}/tache/${tacheId}`);
  }

 ajouterCommentaire(commentaire: Commentaire): Observable<Commentaire> {
  return this.http.post<Commentaire>(`${this.apiUrl}/tache/${commentaire.tacheId}`, commentaire);
}

  modifierCommentaire(commentaire: Commentaire): Observable<Commentaire> {
    return this.http.put<Commentaire>(`${this.apiUrl}/${commentaire.id}`, commentaire);
  }

  supprimerCommentaire(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
