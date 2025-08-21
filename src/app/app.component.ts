import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  sidebarOpen = true; // État initial de la sidebar

  // Méthode pour basculer l'état de la sidebar
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}