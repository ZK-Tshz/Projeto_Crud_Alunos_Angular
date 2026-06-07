import { Component } from '@angular/core';
import { Menu } from '../../components/menu/menu';
import { FormsModule } from '@angular/forms';
import { Aluno } from '../../models/aluno';

@Component({
  selector: 'app-cadastro',
  imports: [Menu, FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})

export class Cadastro {
  aluno: Aluno = {
    id: 0,
    ra: "",
    nome: "",
    turma: "",
    sala: "",
    periodo: "",
  };

  salvar() {
    console.log(this.aluno)
  }
}
