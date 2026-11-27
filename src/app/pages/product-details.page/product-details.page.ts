import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, OnInit, signal, WritableSignal } from '@angular/core';
import { ProductDto } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details.page',
  imports: [CurrencyPipe],
  templateUrl: './product-details.page.html',
  styleUrl: './product-details.page.scss',
})
export class ProductDetailsPage implements OnInit {
  private readonly _productService = inject(ProductService);
  id = input.required<number>();
  product: WritableSignal<ProductDto | undefined> = signal(undefined);

  ngOnInit(): void {
    this._productService.findById(this.id()).subscribe((data) => {
      this.product.set(data);
    });
  }
}
