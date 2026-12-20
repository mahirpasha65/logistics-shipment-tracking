import { Component } from '@angular/core';

@Component({
  selector: 'app-pixel-truck-scene',
  standalone: true,
  template: `
    <div class="pixel-scene-frame" aria-hidden="true">
      <!-- Continuous edge-to-edge pixel road & lane markings across entire header width -->
      <div class="pixel-road-full">
        <div class="pixel-road-curb"></div>
        <div class="pixel-road-asphalt">
          <div class="pixel-road-dashes"></div>
        </div>
        <div class="pixel-road-base"></div>
      </div>

      <svg class="pixel-scene-svg" viewBox="0 0 960 74" preserveAspectRatio="xMidYMax meet" shape-rendering="crispEdges">
        <!-- Sparse tiny red sparkling particles in header sky -->
        <rect class="sky-spark sp1" x="118" y="10" width="2" height="2" fill="#B5383F" />
        <rect class="sky-spark sp2" x="342" y="14" width="2" height="2" fill="#D4464C" />
        <rect class="sky-spark sp3" x="592" y="8" width="2" height="2" fill="#9E2B32" />
        <rect class="sky-spark sp4" x="896" y="12" width="2" height="2" fill="#C93D44" />

        <!-- Pixel-art Tree 1 (Left, deep emerald & charcoal trunk) -->
        <g class="pixel-tree">
          <rect x="64" y="42" width="4" height="16" fill="#2A2621" />
          <rect x="65" y="42" width="2" height="16" fill="#3D372F" />
          <rect x="54" y="34" width="24" height="8" fill="#17442B" />
          <rect x="56" y="28" width="20" height="8" fill="#1E5B39" />
          <rect x="60" y="22" width="12" height="6" fill="#2F8F5B" />
          <rect x="62" y="24" width="4" height="2" fill="#52AC78" opacity="0.65" />
        </g>

        <!-- Pixel-art Tree 2 (Left-mid smaller tree) -->
        <g class="pixel-tree">
          <rect x="148" y="46" width="4" height="12" fill="#2A2621" />
          <rect x="140" y="38" width="20" height="8" fill="#143A25" />
          <rect x="142" y="32" width="16" height="6" fill="#1E5B39" />
          <rect x="146" y="28" width="8" height="4" fill="#2F8F5B" />
        </g>

        <!-- Pixel-art Streetlight 1 (x=236) -->
        <g class="pixel-streetlight">
          <rect x="236" y="24" width="2" height="34" fill="#2A2F2C" />
          <rect x="234" y="54" width="6" height="4" fill="#1E2320" />
          <rect x="236" y="22" width="10" height="2" fill="#2A2F2C" />
          <rect x="244" y="24" width="4" height="2" fill="#E07D38" />
          <polygon points="242,26 250,26 258,58 234,58" fill="#E07D38" opacity="0.06" />
        </g>

        <!-- Pixel-art Tree 3 (Center-left background) -->
        <g class="pixel-tree">
          <rect x="378" y="44" width="4" height="14" fill="#2A2621" />
          <rect x="368" y="36" width="24" height="8" fill="#143A25" />
          <rect x="372" y="30" width="16" height="6" fill="#1E5B39" />
          <rect x="375" y="25" width="10" height="5" fill="#2F8F5B" />
        </g>

        <!-- Pixel-art Streetlight 2 (x=496) -->
        <g class="pixel-streetlight">
          <rect x="496" y="24" width="2" height="34" fill="#2A2F2C" />
          <rect x="494" y="54" width="6" height="4" fill="#1E2320" />
          <rect x="496" y="22" width="10" height="2" fill="#2A2F2C" />
          <rect x="504" y="24" width="4" height="2" fill="#C4A259" />
          <polygon points="502,26 510,26 518,58 494,58" fill="#C4A259" opacity="0.06" />
        </g>

        <!-- Pixel-art Tree 4 (Right-center beside house) -->
        <g class="pixel-tree">
          <rect x="646" y="42" width="4" height="16" fill="#2A2621" />
          <rect x="636" y="34" width="24" height="8" fill="#17442B" />
          <rect x="638" y="28" width="20" height="8" fill="#1E5B39" />
          <rect x="642" y="23" width="12" height="5" fill="#2F8F5B" />
        </g>

        <!-- Pixel-art Streetlight 3 (x=722, near house) -->
        <g class="pixel-streetlight">
          <rect x="722" y="24" width="2" height="34" fill="#2A2F2C" />
          <rect x="720" y="54" width="6" height="4" fill="#1E2320" />
          <rect x="722" y="22" width="10" height="2" fill="#2A2F2C" />
          <rect x="730" y="24" width="4" height="2" fill="#E07D38" />
          <polygon points="728,26 736,26 744,58 720,58" fill="#E07D38" opacity="0.07" />
        </g>

        <!-- Pixel-art House (x=786..842) -->
        <g class="pixel-house">
          <!-- Roof (deep muted red & saffron/gold eave) -->
          <rect x="798" y="22" width="28" height="2" fill="#8C3732" />
          <rect x="794" y="24" width="36" height="2" fill="#6E2A26" />
          <rect x="790" y="26" width="44" height="2" fill="#521F1D" />
          <rect x="786" y="28" width="52" height="2" fill="#E07D38" />
          <!-- Chimney -->
          <rect x="822" y="18" width="6" height="6" fill="#232624" />
          <rect x="822" y="17" width="6" height="1" fill="#9E3E39" />

          <!-- House Walls (charcoal-beige) -->
          <rect x="790" y="30" width="44" height="28" fill="#24221E" />
          <rect x="790" y="30" width="2" height="28" fill="#3B3730" />
          <rect x="832" y="30" width="2" height="28" fill="#181714" />

          <!-- Door (muted red with gold doorknob) -->
          <rect x="796" y="42" width="10" height="16" fill="#5D2724" />
          <rect x="797" y="43" width="8" height="15" fill="#461D1B" />
          <rect x="803" y="50" width="2" height="2" fill="#C4A259" />

          <!-- Porch Lantern -->
          <rect class="porch-light" x="793" y="39" width="2" height="2" fill="#EAE6DC" />
          <rect class="porch-halo" x="791" y="41" width="6" height="4" fill="#E07D38" opacity="0.28" />

          <!-- Warm Window -->
          <rect x="812" y="36" width="12" height="10" fill="#3A362F" />
          <rect class="house-window" x="813" y="37" width="10" height="8" fill="#C4893B" />
          <rect x="817" y="37" width="2" height="8" fill="#24221E" />
          <rect x="813" y="40" width="10" height="2" fill="#24221E" />
          <rect class="house-window-glint" x="814" y="38" width="2" height="2" fill="#EAE6DC" opacity="0.8" />

          <!-- Doorstep Platform -->
          <rect x="780" y="56" width="14" height="2" fill="#4C473E" />
          <rect x="782" y="54" width="10" height="2" fill="#6E675A" />
        </g>

        <!-- Pixel-art Tree 5 (Far Right) -->
        <g class="pixel-tree">
          <rect x="886" y="44" width="4" height="14" fill="#2A2621" />
          <rect x="876" y="36" width="24" height="8" fill="#17442B" />
          <rect x="878" y="30" width="20" height="8" fill="#1E5B39" />
          <rect x="882" y="25" width="12" height="5" fill="#2F8F5B" />
        </g>

        <!-- Road Curb & Markings inside SVG aligned cleanly with full-width CSS road -->
        <rect x="0" y="58" width="960" height="2" fill="#2B2E2C" />
        <rect x="0" y="60" width="960" height="12" fill="#111312" />
        <rect x="0" y="72" width="960" height="2" fill="#191C1A" />
        <rect x="18" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="66" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="114" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="162" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="210" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="258" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="306" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="354" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="402" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="450" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="498" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="546" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="594" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="642" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="690" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="738" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="786" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="834" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="882" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />
        <rect x="930" y="65" width="18" height="2" fill="#8C8474" opacity="0.52" />

        <!-- Delivered Cardboard Parcel at Doorstep (subtle drop animation) -->
        <g class="dropped-parcel">
          <rect x="783" y="48" width="8" height="6" fill="#836A4E" />
          <rect x="783" y="48" width="8" height="1" fill="#E07D38" opacity="0.88" />
          <rect x="786" y="48" width="2" height="6" fill="#5A4834" />
          <rect x="784" y="50" width="2" height="1" fill="#9E3E39" />
        </g>

        <!-- Animated 2D Pixel-Art Delivery Truck (emerald, saffron, charcoal, muted red) -->
        <g class="truck-mover">
          <g class="truck-bob">
            <!-- Cargo Box Frame -->
            <rect x="0" y="28" width="38" height="22" fill="#1A452F" />
            <rect x="0" y="28" width="38" height="2" fill="#2F8F5B" />
            <rect x="0" y="28" width="2" height="22" fill="#23573B" />
            <rect x="36" y="30" width="2" height="20" fill="#153524" />
            <rect x="2" y="46" width="34" height="4" fill="#16211B" />

            <!-- Cutaway cargo interior carrying cardboard parcels -->
            <rect x="3" y="31" width="32" height="15" fill="#0E110F" />
            <rect x="5" y="38" width="10" height="8" fill="#745D44" />
            <rect x="5" y="38" width="10" height="1" fill="#9D8160" />
            <rect x="9" y="38" width="2" height="8" fill="#52402E" />

            <rect x="17" y="37" width="11" height="9" fill="#856B4E" />
            <rect x="17" y="37" width="11" height="1" fill="#E07D38" opacity="0.85" />
            <rect x="22" y="37" width="2" height="9" fill="#5B4834" />

            <rect x="9" y="31" width="9" height="7" fill="#68523B" />
            <rect x="9" y="31" width="9" height="1" fill="#EAE6DC" opacity="0.7" />

            <g class="cargo-parcel">
              <rect x="24" y="32" width="8" height="5" fill="#8C7154" />
              <rect x="24" y="32" width="8" height="1" fill="#E07D38" opacity="0.9" />
            </g>

            <!-- Muted red & saffron trim stripe on truck body -->
            <rect x="2" y="47" width="34" height="1" fill="#9E3E39" opacity="0.95" />

            <!-- Truck Cab (charcoal + emerald roof + muted red & saffron highlights) -->
            <rect x="38" y="34" width="16" height="16" fill="#1E2320" />
            <rect x="38" y="34" width="12" height="2" fill="#2F8F5B" />
            <rect x="50" y="36" width="4" height="4" fill="#1E2320" />
            <!-- Tinted dark windshield -->
            <rect x="43" y="37" width="8" height="6" fill="#101312" />
            <rect x="44" y="38" width="2" height="4" fill="#8C8474" opacity="0.55" />
            <!-- Cab trim & bumper -->
            <rect x="38" y="47" width="16" height="1" fill="#9E3E39" opacity="0.95" />
            <rect x="53" y="47" width="3" height="3" fill="#E07D38" />

            <!-- Saffron/warm headlight & beam -->
            <rect x="54" y="44" width="2" height="2" fill="#EAE6DC" />
            <polygon points="56,43 74,40 74,49 56,46" fill="#E07D38" opacity="0.14" />

            <!-- Chassis & Wheels -->
            <rect x="2" y="50" width="52" height="3" fill="#0E100F" />
            <rect x="8" y="50" width="8" height="8" fill="#0B0D0C" />
            <rect x="10" y="50" width="4" height="8" fill="#212523" />
            <rect x="8" y="52" width="8" height="4" fill="#212523" />
            <rect x="11" y="53" width="2" height="2" fill="#C4A259" />

            <rect x="40" y="50" width="8" height="8" fill="#0B0D0C" />
            <rect x="42" y="50" width="4" height="8" fill="#212523" />
            <rect x="40" y="52" width="8" height="4" fill="#212523" />
            <rect x="43" y="53" width="2" height="2" fill="#C4A259" />
          </g>
        </g>
      </svg>
    </div>
  `,
  styles: [`
    .pixel-scene-frame {
      width: 100%;
      position: relative;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }

    .pixel-road-full {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 17px;
      pointer-events: none;
      z-index: 0;
    }

    .pixel-road-curb {
      height: 2px;
      background-color: #2B2E2C;
    }

    .pixel-road-asphalt {
      height: 13px;
      background-color: #111312;
      display: flex;
      align-items: center;
    }

    .pixel-road-dashes {
      width: 100%;
      height: 2px;
      background-image: repeating-linear-gradient(
        90deg,
        rgba(140, 132, 116, 0.52) 0 18px,
        transparent 18px 48px
      );
    }

    .pixel-road-base {
      height: 2px;
      background-color: #191C1A;
    }

    .pixel-scene-svg {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 1120px;
      height: auto;
      image-rendering: pixelated;
      display: block;
    }

    .truck-mover {
      animation: truckJourney 14s linear infinite;
      will-change: transform;
    }

    .truck-bob {
      animation: truckSuspension 0.45s steps(2, end) infinite;
    }

    .dropped-parcel {
      opacity: 0;
      animation: parcelDrop 14s ease-out infinite;
    }

    .cargo-parcel {
      animation: cargoParcelLeave 14s linear infinite;
    }

    .porch-light,
    .house-window {
      animation: houseGlow 14s ease-in-out infinite;
    }

    .sky-spark {
      animation: skySparkle 6.5s ease-in-out infinite;
    }
    .sp2 { animation-delay: -2.1s; animation-duration: 8s; }
    .sp3 { animation-delay: -4.2s; animation-duration: 7.2s; }
    .sp4 { animation-delay: -1.4s; animation-duration: 9s; }

    @keyframes truckJourney {
      0%   { transform: translateX(-80px); opacity: 0; }
      5%   { opacity: 1; }
      44%  { transform: translateX(714px); opacity: 1; }
      62%  { transform: translateX(714px); opacity: 1; }
      93%  { transform: translateX(975px); opacity: 1; }
      97%  { transform: translateX(990px); opacity: 0; }
      100% { transform: translateX(-80px); opacity: 0; }
    }

    @keyframes truckSuspension {
      0%   { transform: translateY(0px); }
      50%  { transform: translateY(-1px); }
      100% { transform: translateY(0px); }
    }

    @keyframes parcelDrop {
      0%, 46% { opacity: 0; transform: translate(-18px, -10px); }
      51%     { opacity: 1; transform: translate(-6px, -6px); }
      56%     { opacity: 1; transform: translate(0px, 0px); }
      84%     { opacity: 1; transform: translate(0px, 0px); }
      92%, 100% { opacity: 0; transform: translate(0px, 0px); }
    }

    @keyframes cargoParcelLeave {
      0%, 46% { opacity: 1; }
      50%, 94% { opacity: 0; }
      100%    { opacity: 1; }
    }

    @keyframes houseGlow {
      0%, 46% { fill: #C4893B; }
      54%, 70% { fill: #E8A653; }
      82%, 100% { fill: #C4893B; }
    }

    @keyframes skySparkle {
      0%, 100% { opacity: 0.2; }
      50%      { opacity: 0.78; }
    }
  `]
})
export class PixelTruckSceneComponent {}
