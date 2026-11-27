import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductForm } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-create.page',
  imports: [FormsModule],
  templateUrl: './product-create.page.html',
  styleUrl: './product-create.page.scss',
})
export class ProductCreatePage {
  private readonly _productService = inject(ProductService);
  form: ProductForm = {
    name: '',
    price: 0,
  };
  submit() {
    this._productService.create(this.form).subscribe((product) => {
      console.log(product);
      console.log('Ok');
    });
  }
}
