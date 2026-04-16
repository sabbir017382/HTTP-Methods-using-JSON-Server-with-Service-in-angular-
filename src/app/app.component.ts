import { Component, OnInit } from '@angular/core';
import { ProductService } from './service/product.service';
import { Product } from './product.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  productList: Product[] = [];
  editMode = false;
  currentId: any = null;
  currentProduct: Product = { productName: '', expiryDate: '', price: 0 };

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    this.service.getAll().subscribe((res) => (this.productList = res));
  }

  onEdit(product: Product) {
    this.editMode = true;
    this.currentId = product.id;
    this.currentProduct = { ...product };
  }

  onSubmit() {
    const action = this.editMode
      ? this.service.update(this.currentId, this.currentProduct)
      : this.service.create(this.currentProduct);

    action.subscribe(() => {
      this.fetchProducts();
      this.resetForm();
    });
  }

  removeProduct(id: any) {
    this.service.delete(id).subscribe(() => this.fetchProducts());
  }

  resetForm() {
    this.editMode = false;
    this.currentId = null;
    this.currentProduct = { productName: '', expiryDate: '', price: 0 };
  }
}
