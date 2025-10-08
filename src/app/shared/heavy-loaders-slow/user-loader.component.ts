import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-loader',
  template: `
    <div class="p-4 space-y-4">
      <div class="h-8 bg-gray-300 rounded animate-pulse"></div>
    </div>
  `,
  styles: [],
})

export class UserLoaderComponent implements OnInit {
  constructor() { }

  ngOnInit() { }
}
