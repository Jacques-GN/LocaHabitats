import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogementCard, Logement } from './component/logement-card/logement-card';

@Component({
  imports: [RouterOutlet, LogementCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly nomApp = "LocalHabitats";
  protected readonly slogan = "Trouver votre logement au Burkina Faso";

  protected readonly logementTest: Logement = {
    titre: "Villa moderne F4",
    quartier: "Ouaga 2000",
    ville: "Ouagadougou",
    chambres: 3,
    surface: 140,
    prixMensuel: 250000
  };
}