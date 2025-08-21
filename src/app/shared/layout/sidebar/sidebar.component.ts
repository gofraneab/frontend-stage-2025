import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() ouvert = true; // Contrôle l'état d'ouverture
  @Output() fermer = new EventEmitter<void>(); // Événement de fermeture

  // Méthode pour émettre l'événement de fermeture
  onFermer() {
    this.fermer.emit();
  }
}