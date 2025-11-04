import { Component } from '@angular/core';

@Component({
  selector: 'app-tarefas',
  templateUrl: './tarefas.component.html',
  styleUrls: ['./tarefas.component.css']
})
export class TarefasComponent {
  novaTarefa: string = '';
  tarefas: string[] = []; // aplicação vai iniciar vazia

  adicionarTarefa(){
    const valor = this.novaTarefa.trim(); //trim remove espaços do inicio e do fim
    if(valor!==''){ //se valor diferente de vazio
      this.tarefas.push(valor); //acrescenta valor no array tarefas
      this.novaTarefa=''; // deixa vazio o novaTarefa
    }
  }
  removerTarefa(index: number){
    if(index >= 0 && index < this.tarefas.length){ 
      this.tarefas.splice(index,1)
    }
  }
}
