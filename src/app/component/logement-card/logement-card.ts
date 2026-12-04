import { Component, input, output } from '@angular/core';
import { Logement } from '../../models/logement.model';

@Component({
  selector: 'app-logement-card',
  imports: [],
  templateUrl: './logement-card.html',
  styleUrl: './logement-card.css',
})
export class LogementCard {
  // reçu du parent (étape 5)
  readonly logement = input.required<Logement>();

  // envoyé au parent (étape 6)
  readonly selectionne = output<Logement>();

  protected estFavori = false;

  protected basculerFavori(): void {
    this.estFavori = !this.estFavori;
  }

  protected voirDetails(): void {
    this.selectionne.emit(this.logement());
  }
}