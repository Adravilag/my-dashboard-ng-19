import { ChangeDetectionStrategy, Component } from '@angular/core';
import { routes } from '../../app.routes';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidermenu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidermenu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidermenuComponent {

  public menuItems = routes.map((route) => (route.children ??= []))
      .flat()
      .filter((route) => route && route.path)
      .filter((route) => !route.path?.includes(':'))


  constructor() {
    console.log(this.menuItems);
  }
}
