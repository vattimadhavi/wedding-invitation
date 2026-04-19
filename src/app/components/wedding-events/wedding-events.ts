import { Component } from '@angular/core';

type WeddingEvent = {
  name: string;
  date: string;
  time: string;
  venue?: string;
};

@Component({
  selector: 'app-wedding-events',
  imports: [],
  templateUrl: './wedding-events.html',
  styleUrl: './wedding-events.scss'
})
export class WeddingEvents {
  events: WeddingEvent[] = [
    { name: 'Haldi',     date: 'May 9, 2026',  time: '6:00 PM' },
    { name: 'Pradhanam', date: 'May 10, 2026', time: '12:30 PM' },
    { name: 'Muhurtam',  date: 'May 10, 2026', time: '10:19 PM' },
    { name: 'Vratham',   date: 'May 11, 2026', time: '9:00 AM' },
  ];
}
