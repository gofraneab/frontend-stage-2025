import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/layout/navbar/navbar.component';
import { HomeComponent } from './features/home/home.component';
import { ProjetsComponent } from './features/projets/projets.component';
import { UtilisateursComponent } from './features/utilisateurs/utilisateurs.component';
import { HttpClientModule } from '@angular/common/http';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { KanbanBoardComponent } from './features/kanban-board/kanban-board.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { FormProjetComponent } from './features/projets/form-projet/form-projet.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from './shared/layout/sidebar/sidebar.component';
import { InitialsPipe } from './shared/pipes/initials.pipe';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    ProjetsComponent,
    UtilisateursComponent,
    KanbanBoardComponent,
    FooterComponent,
    FormProjetComponent,
    SidebarComponent,
    InitialsPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DragDropModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
    
    

  ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
