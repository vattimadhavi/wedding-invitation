import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero implements OnInit {
  isVisible = false;

  petals = Array.from({ length: 15 }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 8 + Math.random() * 12,
    size: 12 + Math.random() * 16,
  }));

  ngOnInit() {
    setTimeout(() => this.isVisible = true, 300);
  }

  scrollToNext() {
    const heroHost = document.querySelector('app-hero');
    const next = heroHost?.nextElementSibling as HTMLElement | null;
    next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
