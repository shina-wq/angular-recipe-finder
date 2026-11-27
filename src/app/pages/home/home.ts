import { Component } from '@angular/core';
import { CtaBanner } from '../../shared/cta-banner/cta-banner';

@Component({
  selector: 'app-home',
  imports: [CtaBanner],
  template: `
    <h1 class="container">Home</h1>
    <app-cta-banner />
  `,
})
export class Home {}
