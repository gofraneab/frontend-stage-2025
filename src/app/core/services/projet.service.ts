import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjetService {
  private apiUrl = 'http://localhost:8082/api/projets';

  constructor(private http: HttpClient) {}

  // Prédire le retard pour un projet
  predictRetard(projetId: number): Observable<{ retard: number }> {
    return this.http.post<{ retard: number }>(
      `${this.apiUrl}/${projetId}/predict-retard`, 
      {}
    );
  }

  ajouterProjet(projet: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, projet); // <-- il faut retourner l'Observable
  }
  // ...existing code...
getProjetById(id: number): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}

ajouterTacheAuProjet(projetId: number, tache: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/${projetId}/taches`, tache);
}
// ...existing code...

  getProjets(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
