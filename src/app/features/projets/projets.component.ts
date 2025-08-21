import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Projet } from 'src/app/core/models/projet.model'
import { ProjetService } from 'src/app/core/services/projet.service';

// ✅ Utilisez un type intersection au lieu d'extension
type ProjetAvecPrediction = Projet & {
  _prediction?: number;
  _predictionLoading?: boolean;
};

@Component({
  selector: 'app-projets',
  templateUrl: './projets.component.html',
  styleUrls: ['./projets.component.scss']
})
export class ProjetsComponent implements OnInit {
  projets: ProjetAvecPrediction[] = [];
  loading = true;
  predictingProjects = new Set<number>();

  constructor(private projetService: ProjetService, private router: Router) {}

  ouvrirBoard(id: number) {
    this.router.navigate(['/projets', id]);
  }

  ngOnInit() {
    this.loadProjets();
  }

  loadProjets() {
    this.projetService.getProjets().subscribe({
      next: (data) => {
        this.projets = data.map(projet => ({
          ...projet,
          _prediction: undefined,
          _predictionLoading: false
        }));
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des projets', err);
        this.loading = false;
      }
    });
  }

  // ✅ Correction de la méthode
  predictRetard(projet: ProjetAvecPrediction, event: Event) {
    event.stopPropagation();
    
    projet._predictionLoading = true;
    this.predictingProjects.add(projet.id);

    this.projetService.predictRetard(projet.id).subscribe({
      next: (response) => {
        projet._prediction = response.retard;
        projet._predictionLoading = false;
        this.predictingProjects.delete(projet.id);
      },
      error: (err) => {
        console.error('Erreur lors de la prédiction', err);
        projet._predictionLoading = false;
        this.predictingProjects.delete(projet.id);
      }
    });
  }

  getPredictionText(projet: ProjetAvecPrediction): string {
    if (projet._predictionLoading) return '⚡ Analyse...';
    if (projet._prediction === undefined) return '🔮 Prédire le retard';
    return projet._prediction === 1 ? '⚠️ Risque de retard' : '✅ Dans les temps';
  }

  getPredictionClass(projet: ProjetAvecPrediction): string {
    if (projet._prediction === undefined) return 'bg-gray-100 text-gray-800';
    return projet._prediction === 1 
      ? 'bg-red-100 text-red-800 border-red-300' 
      : 'bg-green-100 text-green-800 border-green-300';
  }

  isPredicting(projetId: number): boolean {
    return this.predictingProjects.has(projetId);
  }
}