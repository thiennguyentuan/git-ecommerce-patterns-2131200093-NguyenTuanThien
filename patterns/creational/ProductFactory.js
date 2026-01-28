class Product {
  constructor(details) {
    this.name = details.name || 'Generic Product';
    this.price = details.price || 0;
  }

  getPrice() {
    return this.price;
  }

  getDescription() {
    return this.name;
  }

  describe() {
    console.log(`${this.name} - $${this.price}`);
  }
}

class Book extends Product {
  constructor(details) {
    super(details);
    this.name = details.title;
  }

  describe() {
    console.log(`Book: "${this.name}" - $${this.price}`);
  }
}

class Electronic extends Product {
  constructor(details) {
    super(details);
    this.name = details.model;
  }

  describe() {
    console.log(`Electronic: ${this.name} - $${this.price}`);
  }
}

class ProductFactory {
  createProduct(type, details) {
    switch (type) {
      case 'book':
        return new Book(details);
      case 'electronic':
        return new Electronic(details);
      default:
        return new Product(details);
    }
  }
}

export { ProductFactory };
