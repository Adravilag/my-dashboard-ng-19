import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TitleComponent } from "@app/shared/title/title.component";

@Component({
  selector: 'app-change-detection-page',
  imports: [TitleComponent, JsonPipe],
  templateUrl: './change-detection-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ChangeDetectionPageComponent {

  public frameworkAsSignal = signal({name: 'Angular', releaseDate: 2016});
  public frameWorkAsProperty = {name: 'Angular', releaseDate: 2016};
  public currentFramework = computed( () => `Changed Framework: ${this.frameworkAsSignal().name}` );

  constructor() {
    setTimeout(() => {
      this.frameworkAsSignal.update( fw => ({...fw, name: 'React', releaseDate: 2013}) );
      // this.frameWorkAsProperty = {...this.frameWorkAsProperty, name: 'React', releaseDate: 2013};
    }, 2000);
  }

}
