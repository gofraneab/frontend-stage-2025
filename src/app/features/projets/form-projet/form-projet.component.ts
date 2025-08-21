import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjetService } from 'src/app/core/services/projet.service';
import { Projet } from 'src/app/core/models/projet.model';

@Component({
  selector: 'app-form-projet',
  templateUrl: './form-projet.component.html',
  styleUrls: ['./form-projet.component.scss'],
})
export class FormProjetComponent {
  projetForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private projetService: ProjetService
  ) {
    this.projetForm = this.fb.group({
      nom: ['', Validators.required],
      description: ['', Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      statut: ['EN_COURS', Validators.required],
    });
  }

  onSubmit() {
    if (this.projetForm.valid) {
      const nouveauProjet: Projet = this.projetForm.value;
      this.projetService.ajouterProjet(nouveauProjet).subscribe({
        next: () => {
          alert('Projet ajouté avec succès !');
          this.projetForm.reset();
        },
        error: () => alert('Erreur lors de l\'ajout'),
      });
    }
  }
}
