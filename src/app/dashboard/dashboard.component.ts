import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidermenuComponent } from "@shared/sidermenu/sidermenu.component";

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, SidermenuComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DashboardComponent { }
