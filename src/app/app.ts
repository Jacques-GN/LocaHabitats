import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogementCard } from './component/logement-card/logement-card';

@Component({
  imports: [RouterOutlet, LogementCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly nomApp = "LocalHabitats";
  protected readonly slogan = "Touver votre logement au Burkina Faso";
}
