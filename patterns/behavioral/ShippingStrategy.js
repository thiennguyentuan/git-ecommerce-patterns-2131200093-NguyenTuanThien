class FlatRateStrategy {
  calculate(packageDetails) {
    return 10;
  }
}

class WeightBasedStrategy {
  calculate(packageDetails) {
    const w = Number(packageDetails?.weight ?? 0);
    return w * 3;
  }
}

class ShippingCalculator {
  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculate(packageDetails) {
    if (!this.strategy) throw new Error('Strategy not set');
    return this.strategy.calculate(packageDetails);
  }
}

export { ShippingCalculator, FlatRateStrategy, WeightBasedStrategy };
