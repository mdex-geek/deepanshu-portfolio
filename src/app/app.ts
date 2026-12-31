import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NetflixCursor } from './shared/netflix-cursor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NetflixCursor],
  template: `
    <app-netflix-cursor />
    <router-outlet />
  `,
})
export class App {}
