import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TitleComponent } from '@app/shared/title/title.component';

type Grade = 'A' | 'B' | 'C' | 'D' | 'F';

@Component({
  selector: 'app-control-flow-page',
  imports: [TitleComponent],
  templateUrl: './control-flow-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ControlFlowPageComponent {
  public showContent = signal(false);
  public grade = signal<Grade>('A');
  public frameworks = signal(['Angular', 'React', 'Vue', 'Svelte', 'Ember', 'Backbone']);
  public frameworks2 = signal(['']);
  public isShowingFrameworks = signal(true);

  public toggleContent() {
    this.showContent.update((value) => !value);
  }

  public changeGrade() {
    this.grade.update((currentGrade) => {
      switch (currentGrade) {
        case 'A':
          return 'B';
        case 'B':
          return 'C';
        case 'C':
          return 'D';
        case 'D':
          return 'F';
        case 'F':
          return 'A';
      }
    });
  }

  public toggleFrameworks() {
    this.isShowingFrameworks.update((value) => !value);
  }

  public switchFrameworks() {
    if (this.isShowingFrameworks()) {
      this.frameworks2.set(this.frameworks());
      this.frameworks.set([]);
    } else {
      this.frameworks.set(this.frameworks2());
      this.frameworks2.set([]);
    }
    this.toggleFrameworks();
  }

}
