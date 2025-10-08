import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { TitleComponent } from "@app/shared/title/title.component";
import { User } from '@app/interfaces/req-response';
import {  switchMap } from 'rxjs';
import { UsersService } from '../../../services/users.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-user-page',
  imports: [TitleComponent],
  templateUrl: './user-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class UserPageComponent {
  private route = inject(ActivatedRoute);
  private usersService = inject(UsersService);

  public titleLabel = computed(() => {
    const id = this.route.snapshot.params['id'];
    if (this.user() ) {
      return `Información del Usuario: ${this.user()!.first_name} ${this.user()!.last_name}`;
    }
    return `Información del Usuario: ${id}`;
  });

  public title = signal('User');
  public user = toSignal<User | undefined>(
    this.route.params.pipe(
      switchMap( ({id}) => this.usersService.getUserById(id)))
  );
}
