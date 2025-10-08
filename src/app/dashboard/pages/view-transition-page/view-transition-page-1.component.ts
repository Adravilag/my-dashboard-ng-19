import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TitleComponent } from "@app/shared/title/title.component";

@Component({
  selector: 'app-view-transition-page-1',
  imports: [TitleComponent],
  templateUrl: './view-transition-page-1.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ViewTransitionPage1Component { }
