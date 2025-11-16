import { Component, Input, HostBinding } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  
  // Uso de @HostBinding
  @HostBinding('class') classes = 'col-md-4 mb-4';
  @HostBinding('style.animation') animation = 'fadeIn 0.5s ease-in';
}