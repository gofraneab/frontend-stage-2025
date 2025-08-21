import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Utilisateur } from '../models/utilisateur.model'; // Adjust the import path as necessary

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {
  private baseUrl = 'http://localhost:8082/api/users';

  constructor(private http: HttpClient) {}

  getUtilisateurs(): Observable<{ content: Utilisateur[] }> {
    return this.http.get<{ content: Utilisateur[] }>(this.baseUrl + '?page=0&size=100');
  }
  // ...existing code...
ajouterUtilisateur(user: Partial<Utilisateur>): Observable<Utilisateur> {
  return this.http.post<Utilisateur>(this.baseUrl, user);
}

modifierUtilisateur(id: number, user: Partial<Utilisateur>): Observable<Utilisateur> {
  return this.http.put<Utilisateur>(`${this.baseUrl}/${id}`, user);
}

supprimerUtilisateur(id: number, role: string): Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: { 'user-role': role } });
}

assignerProjet(userId: number, projetId: number): Observable<Utilisateur> {
  return this.http.post<Utilisateur>(`${this.baseUrl}/${userId}/assign-project/${projetId}`, {});
}
}
