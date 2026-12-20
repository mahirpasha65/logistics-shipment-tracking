import { Component } from '@angular/core';

@Component({
  selector: 'app-red-sparkles',
  standalone: true,
  template: `
    <div class="red-sparkles-layer" aria-hidden="true">
      <!-- Tiny scattered deep crimson & muted ruby particles -->
      <span class="sparkle-dot d1"></span>
      <span class="sparkle-dot d2"></span>
      <span class="sparkle-dot d3"></span>
      <span class="sparkle-dot d4"></span>
      <span class="sparkle-dot d5"></span>
      <span class="sparkle-dot d6"></span>
      <span class="sparkle-dot d7"></span>
      <span class="sparkle-dot d8"></span>

      <!-- Occasional soft red glimmers -->
      <span class="sparkle-glimmer g1"></span>
      <span class="sparkle-glimmer g2"></span>
      <span class="sparkle-glimmer g3"></span>
      <span class="sparkle-glimmer g4"></span>

      <!-- Delicate floating 4-point star sparkles (brighter ruby highlight peaks) -->
      <svg class="sparkle-star s1" viewBox="0 0 12 12">
        <path d="M6 0 L7 5 L12 6 L7 7 L6 12 L5 7 L0 6 L5 5 Z" fill="#D4464C" />
      </svg>
      <svg class="sparkle-star s2" viewBox="0 0 12 12">
        <path d="M6 0 L6.8 5.2 L12 6 L6.8 6.8 L6 12 L5.2 6.8 L0 6 L5.2 5.2 Z" fill="#B5383F" />
      </svg>
      <svg class="sparkle-star s3" viewBox="0 0 12 12">
        <path d="M6 0 L7 5 L12 6 L7 7 L6 12 L5 7 L0 6 L5 5 Z" fill="#DF565B" />
      </svg>
      <svg class="sparkle-star s4" viewBox="0 0 12 12">
        <path d="M6 0 L6.8 5.2 L12 6 L6.8 6.8 L6 12 L5.2 6.8 L0 6 L5.2 5.2 Z" fill="#9E2B32" />
      </svg>
    </div>
  `,
  styles: [`
    .red-sparkles-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 1;
      overflow: hidden;
    }

    /* Tiny glowing red particles */
    .sparkle-dot {
      position: absolute;
      border-radius: 50%;
      will-change: opacity, transform;
    }

    .d1 {
      width: 2px; height: 2px;
      top: 7%; left: 11%;
      background-color: #A82E34;
      box-shadow: 0 0 6px 1px rgba(168, 46, 52, 0.55);
      animation: twinkleA 7.5s ease-in-out -1.2s infinite;
    }

    .d2 {
      width: 2.5px; height: 2.5px;
      top: 15%; right: 14%;
      background-color: #D4464C;
      box-shadow: 0 0 7px 1px rgba(212, 70, 76, 0.5);
      animation: twinkleB 9s ease-in-out -4.5s infinite;
    }

    .d3 {
      width: 1.8px; height: 1.8px;
      top: 29%; left: 7%;
      background-color: #7D1E24;
      box-shadow: 0 0 5px 1px rgba(125, 30, 36, 0.5);
      animation: twinkleA 10.5s ease-in-out -2.8s infinite;
    }

    .d4 {
      width: 2px; height: 2px;
      top: 6%; right: 28%;
      background-color: #9E2B32;
      box-shadow: 0 0 6px 1px rgba(158, 43, 50, 0.45);
      animation: twinkleB 8.2s ease-in-out -6.1s infinite;
    }

    .d5 {
      width: 2.5px; height: 2.5px;
      top: 63%; right: 3%;
      background-color: #C93D44;
      box-shadow: 0 0 8px 1px rgba(201, 61, 68, 0.52);
      animation: twinkleA 11s ease-in-out -3.4s infinite;
    }

    .d6 {
      width: 2px; height: 2px;
      bottom: 8%; left: 19%;
      background-color: #872329;
      box-shadow: 0 0 5px 1px rgba(135, 35, 41, 0.45);
      animation: twinkleB 9.6s ease-in-out -5.2s infinite;
    }

    .d7 {
      width: 1.8px; height: 1.8px;
      bottom: 22%; right: 11%;
      background-color: #A82E34;
      box-shadow: 0 0 6px 1px rgba(168, 46, 52, 0.48);
      animation: twinkleA 8.8s ease-in-out -7.1s infinite;
    }

    .d8 {
      width: 2.2px; height: 2.2px;
      top: 38%; left: 26%;
      background-color: #B5383F;
      box-shadow: 0 0 6px 1px rgba(181, 56, 63, 0.45);
      animation: twinkleB 12s ease-in-out -1.9s infinite;
    }

    /* Soft atmospheric red glimmers */
    .sparkle-glimmer {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(168, 46, 52, 0.42) 0%, rgba(125, 30, 36, 0.12) 45%, transparent 72%);
      will-change: opacity, transform;
    }

    .g1 {
      width: 12px; height: 12px;
      top: 12%; left: 24%;
      animation: glimmerPulse 11s ease-in-out -2s infinite;
    }

    .g2 {
      width: 14px; height: 14px;
      top: 22%; right: 8%;
      animation: glimmerPulse 13.5s ease-in-out -6.5s infinite;
    }

    .g3 {
      width: 10px; height: 10px;
      bottom: 16%; left: 13%;
      animation: glimmerPulse 12s ease-in-out -9s infinite;
    }

    .g4 {
      width: 12px; height: 12px;
      bottom: 10%; right: 22%;
      animation: glimmerPulse 14.5s ease-in-out -4s infinite;
    }

    /* Delicate floating 4-point star sparkles */
    .sparkle-star {
      position: absolute;
      will-change: opacity, transform;
      filter: drop-shadow(0 0 3px rgba(212, 70, 76, 0.45));
    }

    .s1 {
      width: 8px; height: 8px;
      top: 9%; right: 19%;
      animation: starFloatA 9.5s ease-in-out -1.5s infinite;
    }

    .s2 {
      width: 7px; height: 7px;
      top: 34%; right: 5%;
      animation: starFloatB 12s ease-in-out -5s infinite;
    }

    .s3 {
      width: 8px; height: 8px;
      bottom: 19%; left: 5%;
      animation: starFloatA 10.8s ease-in-out -7.5s infinite;
    }

    .s4 {
      width: 6px; height: 6px;
      top: 21%; left: 31%;
      animation: starFloatB 13.5s ease-in-out -3.2s infinite;
    }

    @keyframes twinkleA {
      0%, 100% { opacity: 0.14; transform: scale(0.85); }
      45%      { opacity: 0.62; transform: scale(1.15); }
      75%      { opacity: 0.25; transform: scale(0.95); }
    }

    @keyframes twinkleB {
      0%, 100% { opacity: 0.18; transform: scale(0.9); }
      55%      { opacity: 0.56; transform: scale(1.2); }
    }

    @keyframes glimmerPulse {
      0%, 100% { opacity: 0.16; transform: scale(0.9); }
      50%      { opacity: 0.48; transform: scale(1.18); }
    }

    @keyframes starFloatA {
      0%, 100% { opacity: 0.16; transform: translateY(0px) scale(0.85); }
      50%      { opacity: 0.68; transform: translateY(-6px) scale(1.08); }
    }

    @keyframes starFloatB {
      0%, 100% { opacity: 0.14; transform: translateY(0px) scale(0.8); }
      55%      { opacity: 0.58; transform: translateY(5px) scale(1.05); }
    }
  `]
})
export class RedSparklesComponent {}
