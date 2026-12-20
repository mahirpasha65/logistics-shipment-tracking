import { Component } from '@angular/core';

@Component({
  selector: 'app-floating-parcels',
  standalone: true,
  template: `
    <div class="sky-parcels-layer" aria-hidden="true">
      <!-- Parcel 1: Upper-right open sky -->
      <svg class="sky-parcel p1" viewBox="0 0 20 20" shape-rendering="crispEdges">
        <rect x="3" y="4" width="14" height="12" fill="#2E261E" />
        <rect x="3" y="4" width="14" height="2" fill="#4A3D30" />
        <rect x="9" y="4" width="2" height="12" fill="#1F1914" />
        <rect x="4" y="6" width="12" height="1" fill="#C4A259" opacity="0.5" />
        <rect x="3" y="4" width="14" height="12" fill="none" stroke="#262A28" stroke-width="1" opacity="0.8" />
      </svg>

      <!-- Parcel 2: Far upper-left subtle distant parcel -->
      <svg class="sky-parcel p2" viewBox="0 0 20 20" shape-rendering="crispEdges">
        <rect x="4" y="5" width="12" height="10" fill="#28211A" />
        <rect x="4" y="5" width="12" height="2" fill="#413529" />
        <rect x="9" y="5" width="2" height="10" fill="#1B1611" />
        <rect x="5" y="7" width="10" height="1" fill="#EAE6DC" opacity="0.35" />
      </svg>

      <!-- Parcel 3: Lower-left margin -->
      <svg class="sky-parcel p3" viewBox="0 0 20 20" shape-rendering="crispEdges">
        <rect x="3" y="4" width="14" height="12" fill="#322920" />
        <rect x="3" y="4" width="14" height="2" fill="#514233" />
        <rect x="9" y="4" width="2" height="12" fill="#211B15" />
        <rect x="4" y="6" width="12" height="1" fill="#9E3E39" opacity="0.55" />
        <rect x="3" y="4" width="14" height="12" fill="none" stroke="#262A28" stroke-width="1" />
      </svg>

      <!-- Parcel 4: Mid-right distant star parcel -->
      <svg class="sky-parcel p4" viewBox="0 0 20 20" shape-rendering="crispEdges">
        <rect x="5" y="6" width="10" height="9" fill="#2B231B" />
        <rect x="5" y="6" width="10" height="1" fill="#46392C" />
        <rect x="9" y="6" width="2" height="9" fill="#1C1712" />
        <rect x="6" y="7" width="8" height="1" fill="#2F8F5B" opacity="0.45" />
      </svg>
    </div>
  `,
  styles: [`
    .sky-parcels-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 1;
      overflow: hidden;
    }

    .sky-parcel {
      position: absolute;
      will-change: transform;
    }

    .p1 {
      width: 22px;
      height: 22px;
      top: 11%;
      right: 5%;
      opacity: 0.48;
      animation: floatSlowA 9.5s ease-in-out infinite;
    }

    .p2 {
      width: 14px;
      height: 14px;
      top: 18%;
      left: 16%;
      opacity: 0.34;
      animation: floatSlowB 13s ease-in-out -4s infinite;
    }

    .p3 {
      width: 19px;
      height: 19px;
      bottom: 14%;
      left: 8%;
      opacity: 0.42;
      animation: floatSlowA 11.5s ease-in-out -7s infinite;
    }

    .p4 {
      width: 15px;
      height: 15px;
      top: 48%;
      right: 2.5%;
      opacity: 0.36;
      animation: floatSlowB 14.5s ease-in-out -2s infinite;
    }

    @keyframes floatSlowA {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-9px); }
    }

    @keyframes floatSlowB {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(8px); }
    }
  `]
})
export class FloatingParcelsComponent {}
