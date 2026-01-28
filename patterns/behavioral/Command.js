class CommandInvoker {
  constructor() {
    this.history = [];
  }

  executeCommand(command) {
    command.execute();
    this.history.push(command);
  }

  undoLastCommand() {
    const cmd = this.history.pop();
    if (cmd) cmd.undo();
  }
}

class AddToCartCommand {
  constructor(cartService, product) {
    this.cartService = cartService;
    this.product = product;

    // ensure product has id so undo can work
    if (this.product && (this.product.id === undefined || this.product.id === null)) {
      this.product.id = Date.now();
    }
  }

  execute() {
    this.cartService.addProduct(this.product);
  }

  undo() {
    this.cartService.removeProduct(this.product.id);
  }
}

export { AddToCartCommand, CommandInvoker };
