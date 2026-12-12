import { Component } from '@angular/core';
import { ABOUT_FACTS, ABOUT_PROSE } from '../../data/about.data';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly prose = ABOUT_PROSE;
  readonly facts = ABOUT_FACTS;
}
