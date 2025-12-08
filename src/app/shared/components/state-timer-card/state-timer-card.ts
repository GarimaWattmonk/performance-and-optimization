import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-state-timer-card',
  imports: [],
  templateUrl: './state-timer-card.html',
  styleUrl: './state-timer-card.css',
})
export class StateTimerCard {
  @Input() title = '';
  @Input() note = '';

  blocks = Array.from({ length: 5 });

}
