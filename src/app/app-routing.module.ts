import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ProjetsComponent } from './features/projets/projets.component';
import { UtilisateursComponent } from './features/utilisateurs/utilisateurs.component';
import { FormProjetComponent } from './features/projets/form-projet/form-projet.component';
import { KanbanBoardComponent } from './features/kanban-board/kanban-board.component';

const routes: Routes = [
   { path: '', component: HomeComponent },
  { path: 'projets', component: ProjetsComponent },
  { path: 'utilisateurs', component: UtilisateursComponent },
  { path: 'projets/ajouter', component: FormProjetComponent },
  { path: 'projets/:id', component: KanbanBoardComponent },


  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
