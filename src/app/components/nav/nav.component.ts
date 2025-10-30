import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class NavComponent implements OnInit {

  currentPage: string = 'direitos';

  constructor(private router: Router) {}

  ngOnInit() {
    // Monitorar mudanças de rota para atualizar a navegação ativa
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateActivePage(event.url);
      });

    // Definir página ativa inicial
    this.updateActivePage(this.router.url);
  }

  navigateTo(page: string) {
    this.currentPage = page;
    this.router.navigate([`/${page}`]);
  }

  private updateActivePage(url: string) {
    if (url.includes('/direitos')) {
      this.currentPage = 'direitos';
    } else if (url.includes('/relatar')) {
      this.currentPage = 'relatar';
    } else if (url.includes('/indicadores')) {
      this.currentPage = 'indicadores';
    } else if (url.includes('/guia')) {
      this.currentPage = 'guia';
    }
  }
}
