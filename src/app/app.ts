  import { Component } from '@angular/core';
  import { RouterOutlet } from '@angular/router';
  import { LogementCard } from './component/logement-card/logement-card';
  import { Header } from './component/header/header';
  import { LOGEMENTS } from './data/logements.mock';
  @Component({
    imports: [RouterOutlet, LogementCard, Header],
    selector: 'app-root',
    styleUrl: './app.css',
    templateUrl: './app.html',
  })
  export class App {
  }