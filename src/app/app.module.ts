import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";
import { AppComponent } from "./app.component";
import { TarefasComponent } from "./tarefas/tarefas.component"; // é o que a gente criou

@NgModule({
declarations:[ //componentes
  AppComponent,
  TarefasComponent
],
imports:[ // modulos
  BrowserModule,
  FormsModule
],
providers:[],
bootstrap:[AppComponent] // indica qual vai iniciar
})
export class AppModule {}