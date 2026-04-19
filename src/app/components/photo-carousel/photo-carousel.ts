import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-photo-carousel',
  imports: [],
  templateUrl: './photo-carousel.html',
  styleUrl: './photo-carousel.scss'
})
export class PhotoCarousel implements OnInit, OnDestroy {
  images = [
    '/images/couple-1.jpg',
    '/images/couple-2.jpg',
    '/images/couple-3.jpg',
    '/images/couple-4.jpg',
    '/images/couple-5.jpg',
    '/images/couple-6.jpg',
  ];

  currentIndex = signal(0);

  private timer?: number;

  ngOnInit() { this.play(); }
  ngOnDestroy() { this.pause(); }

  play() {
    this.pause();
    this.timer = window.setInterval(() => this.next(), 2000);
  }

  pause() {
    if (this.timer) clearInterval(this.timer);
    this.timer = undefined;
  }

  next() {
    this.currentIndex.update(i => (i + 1) % this.images.length);
  }

  goTo(i: number) {
    this.currentIndex.set(i);
    this.play();
  }
}
