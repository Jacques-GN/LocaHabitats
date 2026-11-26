import { Component, Input } from '@angular/core';

export interface Logement {
  titre: string;
  quartier: string;
  ville: string;
  chambres: number;
  surface: number;
  prixMensuel: number;
}

@Component({
  selector: 'app-logement-card',
  templateUrl: './logement-card.html',
  styleUrl: './logement-card.css'
})
export class LogementCard {
  @Input({ required: true }) logement!: Logement;
}