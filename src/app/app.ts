// App.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './component/header/header';
import { LogementCard } from './component/logement-card//logement-card';
import { LOGEMENTS } from './data/logements.mock';
import { Logement } from './models/logement.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, LogementCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly logements = LOGEMENTS;
  protected logementChoisi: Logement | null = null;

  protected onChoisi(logement: Logement): void {
    this.logementChoisi = logement;
  }
}