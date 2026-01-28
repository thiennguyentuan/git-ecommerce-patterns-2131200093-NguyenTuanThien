class OrderTracker {
  constructor(orderId) {
    this.orderId = orderId;
    this.observers = [];
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(o => o !== observer);
  }

  notifyObservers(status) {
    this.observers.forEach(o => o.update(this.orderId, status));
  }

  updateStatus(status) {
    this.notifyObservers(status);
  }
}

class EmailNotifier {
  update(orderId, status) {
    console.log(`Email: Order ${orderId} is now ${status}.`);
  }
}

class DashboardNotifier {
  update(orderId, status) {
    console.log(`Dashboard: Order ${orderId} status updated to ${status}.`);
  }
}

export { OrderTracker, EmailNotifier, DashboardNotifier };
