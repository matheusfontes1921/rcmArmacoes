import { Component } from '@angular/core';
import { LoginComponent } from './login/login.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginComponent], // Importa o LoginComponent
  template: `<app-login></app-login>`, // Renderiza o Login diretamente
  styleUrls: ['./app.component.css']
})
export class AppComponent {}