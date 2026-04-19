import { Component, EventEmitter, HostBinding, Output } from '@angular/core';

@Component({
  selector: 'app-cover',
  imports: [],
  templateUrl: './cover.html',
  styleUrl: './cover.scss'
})
export class Cover {
  @Output() opened = new EventEmitter<void>();
  @Output() tapped = new EventEmitter<void>();

  isOpening = false;
  isOpened = false;

  // Particles that burst radially from the seal's center
  dots = Array.from({ length: 36 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 320;
    return {
      dx: Math.round(Math.cos(angle) * distance),
      dy: Math.round(Math.sin(angle) * distance),
      size: 4 + Math.random() * 8,
      delay: Math.random() * 0.35,
      duration: 1.1 + Math.random() * 1.0,
    };
  });

  @HostBinding('class.is-opened') get hostOpened() { return this.isOpened; }

  open() {
    if (this.isOpening || this.isOpened) return;
    this.isOpening = true;
    this.tapped.emit();

    // Panels begin parting ~0.4s after seal breaks (gives particles room to burst)
    setTimeout(() => {
      this.isOpened = true;
    }, 400);

    // Emit once cover is fully out of the way (panel transform 1.4s + start delay 0.4s + buffer)
    setTimeout(() => {
      this.opened.emit();
    }, 2000);
  }
}
