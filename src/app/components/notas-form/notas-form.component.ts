import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-nota-form',
  templateUrl: './notas-form.component.html',
  styleUrls: ['./notas-form.component.scss']
})
export class NotasFormComponent {
  @Output() nuevaNotaEvent = new EventEmitter<any>();

  enviar(t: string, c: string) {
    if (t.trim() && c.trim()) {
      const objetoNota = { id: Date.now(), titulo: t, contenido: c };
      this.nuevaNotaEvent.emit(objetoNota);
    }
  }
}