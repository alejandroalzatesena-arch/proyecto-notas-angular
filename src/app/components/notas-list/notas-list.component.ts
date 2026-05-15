import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-nota-list',
  templateUrl: './notas-list.component.html',
  styleUrls: ['./notas-list.component.scss']
})
export class NotasListComponent {
  @Input() notas: any[] = [];
  @Output() eliminarEvent = new EventEmitter<number>();
}