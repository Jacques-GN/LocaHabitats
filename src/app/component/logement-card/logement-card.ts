import { Component, Input } from '@angular/core';
import { Logement } from '../../models/logement.model';
import { LOGEMENTS } from '../../data/logements.mock';

@Component({
  imports:[],
  selector: 'app-logement-card',
  templateUrl: './logement-card.html',
  styleUrl: './logement-card.css'
})
export class LogementCard {
  // @Input({ required: true }) logement!: Logement;
  protected readonly logement:Logement=LOGEMENTS[0];
}