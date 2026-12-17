class InventoryEngine {
  constructor() {
    if (this.constructor === InventoryEngine) throw new Error('InventoryEngine adalah abstract class');
  }
  calculate(params) { throw new Error('calculate harus diimplementasi subclass'); }
  describe() { return 'Generic inventory engine'; }
}

module.exports = InventoryEngine;