import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { NavComponent } from '../../components/nav/nav.component'; // ← CAMINHO CORRETO

@Component({
  selector: 'app-guia',
  templateUrl: './guia.page.html',
  styleUrls: ['./guia.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, NavComponent] // ← Adicionar NavComponent aqui
})
export class GuiaPage {

  private ebookUrl: string = 'https://drive.google.com/uc?export=download&id=1D5OWDQ17Ae0ztUb7qBHoaNdSqiohZJt3';

  constructor() { }

  abrirEbook() {
    window.open(this.ebookUrl, '_blank');
  }
}
