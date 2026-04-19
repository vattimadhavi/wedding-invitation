import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

type ConfettiPiece = {
  left: number;
  delay: number;
  duration: number;
  color: string;
  rotation: number;
  drift: number;
  shape: 'circle' | 'bar';
};

@Component({
  selector: 'app-scratch-reveal',
  imports: [],
  templateUrl: './scratch-reveal.html',
  styleUrl: './scratch-reveal.scss'
})
export class ScratchReveal implements AfterViewInit {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  revealed = false;
  private isScratching = false;
  private ctx!: CanvasRenderingContext2D;

  confetti: ConfettiPiece[] = [];

  ngAfterViewInit() {
    this.initCanvas();
    window.addEventListener('resize', () => this.initCanvas());
  }

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    this.ctx = canvas.getContext('2d')!;
    this.ctx.scale(dpr, dpr);
    this.drawGold(rect.width, rect.height);
    this.ctx.globalCompositeOperation = 'destination-out';
  }

  private drawGold(w: number, h: number) {
    const ctx = this.ctx;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#e8c35a');
    grad.addColorStop(0.45, '#d4a537');
    grad.addColorStop(0.55, '#e6bb4a');
    grad.addColorStop(1, '#b8892a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255, 248, 230, 0.85)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 0.9rem "Montserrat", sans-serif';
    ctx.fillText('\u2726  Scratch to Reveal  \u2726', w / 2, h / 2);
  }

  onPointerDown(e: PointerEvent) {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    this.isScratching = true;
    this.scratchAt(e);
  }

  onPointerMove(e: PointerEvent) {
    if (!this.isScratching) return;
    this.scratchAt(e);
  }

  onPointerUp() {
    if (!this.isScratching) return;
    this.isScratching = false;
    this.checkProgress();
  }

  private scratchAt(e: PointerEvent) {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = this.ctx;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 32, 0, Math.PI * 2);
    ctx.fill();
  }

  private checkProgress() {
    const canvas = this.canvasRef.nativeElement;
    const { width, height } = canvas;
    const data = this.ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    let total = 0;
    // Sample alpha channel every ~64 pixels
    for (let i = 3; i < data.length; i += 256) {
      total++;
      if (data[i] === 0) transparent++;
    }
    if (transparent / total > 0.4) {
      this.reveal();
    }
  }

  private reveal() {
    if (this.revealed) return;
    this.revealed = true;
    this.generateConfetti();
  }

  private generateConfetti() {
    const palette = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5', '#f15bb5'];
    this.confetti = Array.from({ length: 70 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 2.4 + Math.random() * 2.2,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * 720 - 360,
      drift: Math.round((Math.random() - 0.5) * 260),
      shape: Math.random() > 0.45 ? 'bar' : 'circle',
    }));
  }
}
