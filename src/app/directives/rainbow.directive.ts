import { Directive, signal } from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
  host: {
    '(keyup)': 'onKeyup()',
    '[style.color]': 'color()',
    '[style.borderColor]': 'borderColor()',
  },
})
export class RainbowDirective {
  color = signal('black');
  borderColor = signal('black');

  onKeyup(): void {
    this.color.set(this.randomColor());
    this.borderColor.set(this.randomColor());
  }

  private randomColor(): string {
    return '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  }
}
