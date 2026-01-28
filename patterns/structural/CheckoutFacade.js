import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
  constructor() {
    this.inventoryService = new InventoryService();
    this.paymentService = new PaymentService();
    this.shippingService = new ShippingService();
  }

  placeOrder(orderDetails) {
    const { userId, productIds, shippingInfo } = orderDetails;

    // 1) Inventory
    const inStock = this.inventoryService.checkStock(productIds);
    if (!inStock) {
      console.log('[CheckoutFacade] Order failed: Out of stock.');
      return false;
    }

    // 2) Payment (lab mock amount)
    const amount = 100;
    const paid = this.paymentService.processPayment(userId, amount);
    if (!paid) {
      console.log('[CheckoutFacade] Order failed: Payment failed.');
      return false;
    }

    // 3) Shipping
    const shipResult = this.shippingService.arrangeShipping(userId, shippingInfo);
    console.log(`[CheckoutFacade] Order placed. Tracking: ${shipResult.trackingId}`);
    return true;
  }
}

export { CheckoutFacade };
