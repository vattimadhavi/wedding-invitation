import { Component, ElementRef, ViewChild } from '@angular/core';
import { Cover } from './components/cover/cover';
import { Hero } from './components/hero/hero';
import { Welcome } from './components/welcome/welcome';
import { ScratchReveal } from './components/scratch-reveal/scratch-reveal';
import { PhotoCarousel } from './components/photo-carousel/photo-carousel';
import { Countdown } from './components/countdown/countdown';
import { WeddingEvents } from './components/wedding-events/wedding-events';
import { Venue } from './components/venue/venue';
import { Closing } from './components/closing/closing';

@Component({
  selector: 'app-root',
  imports: [Cover, Hero, Welcome, ScratchReveal, PhotoCarousel, Countdown, WeddingEvents, Venue, Closing],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('audio', { static: true }) audioRef!: ElementRef<HTMLAudioElement>;

  isOpened = false;
  musicStarted = false;
  isMuted = false;

  constructor() {
    document.body.style.overflow = 'hidden';
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  onCoverOpened() {
    this.isOpened = true;
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  startMusic() {
    if (this.musicStarted) return;
    this.musicStarted = true;
    const audio = this.audioRef.nativeElement;

    // Safety: stop any other <audio> elements on the page (stale HMR instances, etc.)
    document.querySelectorAll('audio').forEach(el => {
      if (el !== audio) { el.pause(); el.currentTime = 0; }
    });

    if (!audio.paused) return;
    audio.volume = 0.55;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  toggleMute() {
    const audio = this.audioRef.nativeElement;
    this.isMuted = !this.isMuted;
    audio.muted = this.isMuted;
    if (!this.isMuted && audio.paused) {
      audio.play().catch(() => {});
    }
  }
}
