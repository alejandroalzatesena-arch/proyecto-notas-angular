import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  listaNotas: any[] = [];

  registrarNota(nuevaNota: any) {
    this.listaNotas.push(nuevaNota);
  }

  borrarNota(id: number) {
    this.listaNotas = this.listaNotas.filter(n => n.id !== id);
  }
}