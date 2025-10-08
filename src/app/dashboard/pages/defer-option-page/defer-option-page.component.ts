import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeavyLoadersFastComponent } from '@app/shared/heavy-loaders-slow/heavy-loaders-fast.component';
import { TitleComponent } from "@app/shared/title/title.component";

@Component({
  selector: 'app-defer-option-page',
  imports: [HeavyLoadersFastComponent, TitleComponent],
  templateUrl: './defer-option-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DeferOptionPageComponent { }
