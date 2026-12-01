import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly nomApp = "LocalHabitats";
  protected readonly slogan = "Trouver votre logement au Burkina Faso";

}
