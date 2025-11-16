import { Component, HostBinding } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  // Uso de @HostBinding
  @HostBinding('class') hostClass = 'product-list-container';
  @HostBinding('style.padding') padding = '20px';

  // Array de productos (listado de objetos)
  products: Product[] = [
    {
      id: 1,
      name: 'Laptop Dell XPS 13',
      description: 'Laptop ultradelgada con procesador Intel Core i7 de última generación',
      price: 1299.99,
      category: 'Computadoras',
      stock: 15
    },
    {
      id: 2,
      name: 'Mouse Logitech MX Master 3',
      description: 'Mouse ergonómico inalámbrico con precisión avanzada',
      price: 99.99,
      category: 'Accesorios',
      stock: 50
    },
    {
      id: 3,
      name: 'Teclado Mecánico Keychron K2',
      description: 'Teclado mecánico inalámbrico con switches intercambiables',
      price: 89.99,
      category: 'Accesorios',
      stock: 30
    },
    {
      id: 4,
      name: 'Monitor Samsung 27" 4K',
      description: 'Monitor 4K UHD con tecnología HDR y 144Hz',
      price: 449.99,
      category: 'Monitores',
      stock: 0
    }
  ];

  // Variables para interpolación
  totalProducts: number = this.products.length;
  storeName: string = 'TechStore Pro';

  // Función para agregar nuevo producto usando variables de plantilla
  addProduct(
    nameInput: HTMLInputElement,
    descInput: HTMLInputElement,
    priceInput: HTMLInputElement,
    categoryInput: HTMLInputElement,
    stockInput: HTMLInputElement
  ): void {
    // Validar que los campos no estén vacíos
    if (!nameInput.value || !descInput.value || !priceInput.value || 
        !categoryInput.value || !stockInput.value) {
      alert('Por favor, completa todos los campos');
      return;
    }

    // Crear nuevo producto
    const newProduct: Product = {
      id: this.products.length + 1,
      name: nameInput.value,
      description: descInput.value,
      price: parseFloat(priceInput.value),
      category: categoryInput.value,
      stock: parseInt(stockInput.value)
    };

    // Agregar al array (actualización reactiva)
    this.products.push(newProduct);
    
    // Actualizar total
    this.totalProducts = this.products.length;

    // Limpiar formulario
    nameInput.value = '';
    descInput.value = '';
    priceInput.value = '';
    categoryInput.value = '';
    stockInput.value = '';

    // Feedback visual
    alert(`Producto "${newProduct.name}" agregado exitosamente!`);
  }

  // Función adicional para demostrar reactividad
  deleteProduct(productId: number): void {
    this.products = this.products.filter(p => p.id !== productId);
    this.totalProducts = this.products.length;
  }
}