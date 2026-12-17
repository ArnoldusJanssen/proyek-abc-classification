const InventoryEngine = require('./InventoryEngine');

class ABCEngine extends InventoryEngine {
  constructor(thresholds = { A: 80, B: 95 }) {
    super();
    this.thresholds = thresholds;
  }

  // UV = D x C → urut desc → % kumulatif → klasifikasi A/B/C
  classify(products) {
    const items = products
      .map(p => ({ product: p, uv: p.demand * p.unitPrice }))
      .sort((a, b) => b.uv - a.uv);

    const total = items.reduce((s, it) => s + it.uv, 0) || 1;
    let cum = 0;

    return items.map(it => {
      cum += it.uv;
      const cumPct = (cum / total) * 100;
      const kelas = cumPct <= this.thresholds.A ? 'A'
                  : cumPct <= this.thresholds.B ? 'B' : 'C';
      return { ...it, cumPct, kelas };
    });
  }

  describe() {
    return `Klasifikasi ABC (Pareto) | A ≤ ${this.thresholds.A}% | B ≤ ${this.thresholds.B}% | sisanya C`;
  }
}

module.exports = ABCEngine;