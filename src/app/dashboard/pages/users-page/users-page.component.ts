import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UsersService } from '@app/services/users.service';
import { TitleComponent } from "@app/shared/title/title.component";

@Component({
  selector: 'app-users-page',
  imports: [TitleComponent, RouterLink],
  templateUrl: './users-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class UsersPageComponent {

  public usersService = inject(UsersService);

}
