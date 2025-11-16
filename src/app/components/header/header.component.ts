import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  // Uso de @HostBinding para aplicar clases al host element
  @HostBinding('class') hostClasses = 'header-component';
  @HostBinding('style.display') display = 'block';
  @HostBinding('style.margin-bottom') marginBottom = '30px';

  // Variables para interpolación
  appTitle: string = 'Tienda Angular con Bootstrap';
  appDescription: string = 'Gestión de productos con Angular y TypeScript';
  currentYear: number = new Date().getFullYear();
  
  // Método que cambia el estilo dinámicamente
  isHighlighted: boolean = false;

  toggleHighlight(): void {
    this.isHighlighted = !this.isHighlighted;
    this.hostClasses = this.isHighlighted 
      ? 'header-component highlighted' 
      : 'header-component';
  }
}