import { Component, OnInit } from '@angular/core';
import { Utilisateur } from 'src/app/core/models/utilisateur.model';
import { UtilisateurService } from 'src/app/core/services/utilisateur.service';


@Component({
  selector: 'app-utilisateurs',
  templateUrl: './utilisateurs.component.html'
})
export class UtilisateursComponent implements OnInit {
  utilisateurs: Utilisateur[] = [];
  loading = true;
  error = '';

  constructor(private utilisateurService: UtilisateurService) {}

  ngOnInit() {
    this.chargerUtilisateurs();
  }

  chargerUtilisateurs() {
    this.loading = true;
    this.utilisateurService.getUtilisateurs().subscribe({
      next: res => {
        this.utilisateurs = res.content;
        this.loading = false;
      },
      error: err => {
        this.error = 'Erreur lors du chargement des utilisateurs.';
        this.loading = false;
      }
    });
  }

  ouvrirModalEdit(user: Utilisateur) {
    // Ouvre une modale pour éditer l'utilisateur (à implémenter)
    alert('Édition utilisateur non implémentée');
  }

  ouvrirModalAssign(user: Utilisateur) {
    // Ouvre une modale pour assigner un projet (à implémenter)
    alert('Assignation projet non implémentée');
  }

  supprimerUtilisateur(id: number) {
    if (confirm('Supprimer cet utilisateur ?')) {
      this.utilisateurService.supprimerUtilisateur(id, 'ADMIN').subscribe({
        next: () => this.chargerUtilisateurs(),
        error: () => alert('Erreur lors de la suppression')
      });
    }
  }
}