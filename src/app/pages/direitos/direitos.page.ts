import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavComponent } from '../../components/nav/nav.component'; // ← CAMINHO CORRETO


@Component({
  selector: 'app-direitos',
  templateUrl: './direitos.page.html',
  styleUrls: ['./direitos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, NavComponent] // ← Adicionar NavComponent aqui
})
export class DireitosPage {

  constructor(private router: Router) {}

  irParaRelatar() {
    this.router.navigate(['/relatar']);
  }
}
