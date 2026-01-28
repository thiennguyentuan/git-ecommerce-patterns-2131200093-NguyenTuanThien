class ProductDecorator {
  constructor(product) {
    this.product = product;
  }

  getPrice() {
    return this.product.getPrice();
  }

  getDescription() {
    return this.product.getDescription();
  }
}

class GiftWrapDecorator extends ProductDecorator {
  getPrice() {
    return super.getPrice() + 5;
  }
  getDescription() {
    return super.getDescription() + ' + Gift Wrap';
  }
}

class ExtendedWarrantyDecorator extends ProductDecorator {
  getPrice() {
    return super.getPrice() + 20;
  }
  getDescription() {
    return super.getDescription() + ' + Extended Warranty';
  }
}

export { GiftWrapDecorator, ExtendedWarrantyDecorator };
