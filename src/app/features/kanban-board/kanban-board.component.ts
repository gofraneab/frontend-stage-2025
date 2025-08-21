import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjetService } from 'src/app/core/services/projet.service';
import { Tache } from 'src/app/core/models/tache.model';
import { CommentaireService } from 'src/app/core/services/commentaire.service';
import { Commentaire } from 'src/app/core/models/commentaire.model';

@Component({
  selector: 'app-kanban-board',
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.scss']
})
export class KanbanBoardComponent implements OnInit {
  projetId!: number;
  projet: any;
  colonnes: { titre: string; taches: Tache[] }[] = [
    { titre: 'A faire', taches: [] },
    { titre: 'En cours', taches: [] },
    { titre: 'Termine', taches: [] }
  ];
  modalOuvert = false;
  colonneActive = 0;
  nouvelleTache = { titre: '', description: '', priorite: '' };

  // Pour les commentaires
  commentairesParTache: { [tacheId: number]: Commentaire[] } = {};
  commentaireInput: { [tacheId: number]: string } = {};

  constructor(
    private route: ActivatedRoute,
    private projetService: ProjetService,
    private commentaireService: CommentaireService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.projetId = Number(params.get('id'));
      this.chargerTachesProjet();
    });
  }

  chargerTachesProjet() {
    this.projetService.getProjetById(this.projetId).subscribe((projet: any) => {
      this.projet = projet;
      const taches: Tache[] = Array.from(projet.taches || []);
      this.colonnes = [
        { titre: 'A faire', taches: taches.filter((t) => t.statut === 'A_FAIRE') },
        { titre: 'En cours', taches: taches.filter((t) => t.statut === 'EN_COURS') },
        { titre: 'Termine', taches: taches.filter((t) => t.statut === 'TERMINE') }
      ];
    });
  }

  ouvrirModalTache(index: number) {
    this.colonneActive = index;
    this.nouvelleTache = { titre: '', description: '', priorite: '' };
    this.modalOuvert = true;
  }

  fermerModal() {
    this.modalOuvert = false;
  }

  ajouterTache() {
    if (this.nouvelleTache.titre.trim() && this.nouvelleTache.priorite) {
      const statut = this.colonnes[this.colonneActive].titre.toUpperCase().replace(' ', '_');
      const tache = { ...this.nouvelleTache, statut };
      this.projetService.ajouterTacheAuProjet(this.projetId, tache).subscribe(() => {
        this.chargerTachesProjet();
        this.fermerModal();
      });
    }
  }

  // Gestion des commentaires
  chargerCommentaires(tacheId: number) {
    this.commentaireService.getCommentairesByTache(tacheId).subscribe(comments => {
      this.commentairesParTache[tacheId] = comments;
    });
  }

  ajouterCommentaire(tacheId: number) {
    const contenu = this.commentaireInput[tacheId]?.trim();
    if (!contenu) return;
    const commentaire: Commentaire = {
      contenu,
      auteur: 'Moi', // ou récupère l'utilisateur connecté
      tacheId
    };
    this.commentaireService.ajouterCommentaire(commentaire).subscribe(() => {
      this.commentaireInput[tacheId] = '';
      this.chargerCommentaires(tacheId);
    });
  }
}