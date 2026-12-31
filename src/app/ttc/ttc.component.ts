import { Component, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
@Component({
  selector: 'app-ttc',
  templateUrl: './ttc.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, DecimalPipe],
})
export class TtcComponent {
  // state
  quantite = signal(1);
  prixUnitaire = signal(0);
  tva = signal(18);

  // discount based on quantity
  remise = computed(() => {
    const q = this.quantite();
    if (q >= 10 && q <= 15) return 20;
    if (q > 15) return 30;
    return 0;
  });

  // total HT after discount
  totalHT = computed(() => {
    const q = this.quantite();
    const p = this.prixUnitaire();
    const r = this.remise();
    return q * p * (1 - r / 100);
  });

  // total TTC
  totalTTC = computed(() => {
    const ht = this.totalHT();
    const t = this.tva();
    return ht * (1 + t / 100);
  });
}
