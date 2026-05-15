import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { NotasFormComponent } from './components/notas-form/notas-form.component';
import { NotasListComponent } from './components/notas-list/notas-list.component';

@NgModule({
  declarations: [
    AppComponent,
    NotasFormComponent,
    NotasListComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }