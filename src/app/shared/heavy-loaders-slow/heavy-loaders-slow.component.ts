import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-heavy-loaders-slow',
  imports: [NgClass],
  template: `
    <section [ngClass]="['w-full h-[600px]', cssClass()]">
      Heavy Loaders Slow Component
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeavyLoadersSlowComponent {

  cssClass = input.required<string>();

  constructor() {
    const start = Date.now();
    while (Date.now() - start < 3000) {
        console.log('Heavy Loaders Slow Component is loading...');
    }
  }

}
