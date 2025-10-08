import { booleanAttribute, ChangeDetectionStrategy, Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-title',
  imports: [],
  templateUrl: './title.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TitleComponent {

  public title = input.required<string>();

  @Input({ transform: booleanAttribute }) public withShadow: boolean = false;

}
