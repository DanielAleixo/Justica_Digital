import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { NavComponent } from '../../components/nav/nav.component'; // ← CAMINHO CORRETO

@Component({
  selector: 'app-relatar',
  templateUrl: './relatar.page.html',
  styleUrls: ['./relatar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, NavComponent] // ← Adicionar NavComponent aqui
})
export class RelatarPage {

  private formsUrl: string = 'https://docs.google.com/forms/d/e/1FAIpQLScAk6_TyS6PMeLflE63KppzUM0CsPlZL8stSa-yKAMMnRqsZA/viewform';

  constructor() { }

  abrirFormulario() {
    window.open(this.formsUrl, '_system');
  }
}
