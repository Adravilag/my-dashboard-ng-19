import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeavyLoadersSlowComponent } from '@app/shared/heavy-loaders-slow/heavy-loaders-slow.component';
import { TitleComponent } from "@app/shared/title/title.component";

@Component({
  selector: 'app-defer-views-page',
  imports: [
    HeavyLoadersSlowComponent,
    TitleComponent
],
  templateUrl: './defer-views-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DeferViewsPageComponent { }
