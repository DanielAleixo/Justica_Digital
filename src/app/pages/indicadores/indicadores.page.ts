import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { NavComponent } from '../../components/nav/nav.component'; // ← CAMINHO CORRETO

@Component({
  selector: 'app-indicadores',
  templateUrl: './indicadores.page.html',
  styleUrls: ['./indicadores.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, NavComponent]
})
export class IndicadoresPage {

  private dashboardUrl: string = 'https://lookerstudio.google.com/reporting/7ef40dd5-04e6-4677-9fe7-4827c45eaa9f';

  constructor() { }

  abrirDashboardCompleto() {
    window.open(this.dashboardUrl, '_blank');
  }
}
