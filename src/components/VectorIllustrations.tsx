import React from 'react';

interface ProductVectorProps {
  productId: string;
  className?: string;
}

/**
 * High-clarity cartoon editorial vector Hero model matching the reference striding overcoat pose.
 * Layered cel-shading planes, crisp tailored lapels, pocket welts, cuff tabs, trouser pleats, and sneakers.
 */
export const HeroVectorModel: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 440 620"
      className={`h-full w-auto select-none ${className}`}
      aria-label="Cartoon vector winter model striding in structured overcoat, wide-leg trousers, and knit beanie"
    >
      {/* Crisp cartoon studio floor shadow */}
      <ellipse cx="222" cy="594" rx="146" ry="12" fill="#0D0D0D" opacity="0.14" />

      {/* Back Striding Trouser Leg + Sneaker */}
      <g>
        <path
          d="M180 368l-60 152 44 16 62-146z"
          fill="#171715"
          stroke="#0D0D0D"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Back leg crease highlight & cuff */}
        <path d="M168 424l-26 68" stroke="#ECECE7" strokeWidth="2" strokeLinecap="round" opacity="0.24" />
        <path d="M119 514l44 16" stroke="#0D0D0D" strokeWidth="3.2" />
        {/* Back Sneaker */}
        <path
          d="M116 516l38 14-8 32c-12 22-30 22-41 12-8-8-3-26 11-58z"
          fill="#A8A8A1"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d="M115 538c14 4 22 10 28 16l-6 10c-12 16-24 14-31 6z"
          fill="#7D7D77"
          stroke="#0D0D0D"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M101 564c12 12 29 12 41-6l6 8c-12 21-33 23-49 8z"
          fill="#F5F5F3"
          stroke="#0D0D0D"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M126 531l12 5M122 541l12 5" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Front Striding Trouser Leg + Sneaker */}
      <g>
        <path
          d="M220 360l64 192h-52l-48-174z"
          fill="#0F0F0D"
          stroke="#0D0D0D"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Tailored pleat & knee fold */}
        <path d="M236 404l32 134" stroke="#ECECE7" strokeWidth="2.2" strokeLinecap="round" opacity="0.28" />
        <path d="M214 446l18 4" stroke="#ECECE7" strokeWidth="2" strokeLinecap="round" opacity="0.2" />
        {/* Front Sneaker */}
        <path
          d="M230 550h46c27 0 43 11 43 25v11h-94v-36z"
          fill="#B9B9B2"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Sneaker side stripe & toe cap */}
        <path d="M242 566h34l18 10" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M294 560c14 2 24 8 24 16h-28v-16z" fill="#DFDFD8" stroke="#0D0D0D" strokeWidth="2.4" />
        <rect
          x="224"
          y="578"
          width="98"
          height="11"
          rx="4"
          fill="#F5F5F3"
          stroke="#0D0D0D"
          strokeWidth="3.2"
        />
        <path d="M276 554l8 11M285 558l6 9" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Flowing Brushed Wool Overcoat — Layered Tailoring */}
      <g>
        {/* Inside Back Coat Flap */}
        <path
          d="M178 144l-70 302 68 15 30-118z"
          fill="#242422"
          stroke="#0D0D0D"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <path d="M126 420l44 10" stroke="#ECECE7" strokeWidth="1.8" opacity="0.3" />

        {/* Main Coat Panel */}
        <path
          d="M198 122c24-4 49 8 58 32l12 190-18 114-108-12 38-308c4-10 10-14 18-16z"
          fill="#4E4E49"
          stroke="#0D0D0D"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Right-edge highlight plane on coat front */}
        <path
          d="M248 150c6 26 11 104 12 190l-16 112-18-2 22-300z"
          fill="#62625C"
        />
        {/* Crisp tailoring seams & fabric folds */}
        <path
          d="M192 224l-26 202M226 254l-8 182"
          stroke="#0D0D0D"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* Notched Coat Lapel & Storm Collar */}
        <path
          d="M198 114l36-11 20 29-33 25z"
          fill="#63635D"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path d="M236 138l18 40-18 12-8-38z" fill="#3B3B37" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />

        {/* Coat Sleeve & Cuff Tab */}
        <path
          d="M214 146c20 6 26 30 18 78l-16 66c-4 10-20 8-23-4l-14-74c-4-34 12-72 35-66z"
          fill="#5E5E58"
          stroke="#0D0D0D"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <path d="M196 270l24 6" stroke="#0D0D0D" strokeWidth="2.6" strokeLinecap="round" />
        {/* Pocket Flap & Welt */}
        <path
          d="M178 282l36 8-4 15-35-8z"
          fill="#3C3C38"
          stroke="#0D0D0D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Double-breasted Coat Buttons */}
        <circle cx="252" cy="206" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
        <circle cx="254" cy="238" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
        <circle cx="255" cy="270" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
      </g>

      {/* Side-Profile Cartoon Head & Knit Cap */}
      <g>
        <path
          d="M216 96h24l5 26-31 5z"
          fill="#E5E5DF"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d="M225 48c20 0 34 12 36 30l7 14c2 4-2 8-7 8l2 10c-2 8-10 12-22 12-16 0-28-12-28-34 0-24 10-40 12-40z"
          fill="#F2F2EC"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path d="M246 76c4-2 8-1 10 2" stroke="#0D0D0D" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="251" cy="83" r="2.6" fill="#0D0D0D" />
        <path d="M224 78c-6 0-8 14 0 16" stroke="#0D0D0D" strokeWidth="2.6" strokeLinecap="round" fill="#E5E5DF" />
        <path d="M204 74c2 16 10 28 18 30l-4-24z" fill="#0D0D0D" />
        {/* Ribbed Cap Crown + Visor */}
        <path
          d="M200 68c-4-28 16-44 40-40 18 3 26 16 26 30l-66 10z"
          fill="#1A1A18"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path d="M220 35l4 28M238 32l4 27M253 38l4 21" stroke="#ECECE7" strokeWidth="1.6" opacity="0.25" />
        <path
          d="M202 66l64-10c12 0 18 8 10 12l-70 10z"
          fill="#0D0D0D"
          stroke="#0D0D0D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

/**
 * High-clarity cartoon editorial product illustrations — zoomed to showcase garment tailoring, fabric knit, and seams clearly.
 */
export const ProductVectorArt: React.FC<ProductVectorProps> = ({ productId, className = '' }) => {
  switch (productId) {
    case 'alpine-wool-coat':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="80" ry="9" fill="#0D0D0D" opacity="0.1" />

          {/* Lower Trouser Peek */}
          <path d="M114 330h28v44h-28zM158 330h28v44h-28z" fill="#181816" stroke="#0D0D0D" strokeWidth="3" />

          {/* Structured Brushed Wool Coat (Large garment focus) */}
          <path
            d="M78 122c16-14 42-20 72-20s56 6 72 20l30 144-28 10-8-52 8 118H76l8-118-8 52-28-10 30-144z"
            fill="#3B3B37"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Cel-shaded coat shadow half */}
          <path
            d="M150 102c-30 0-56 6-72 20l-30 144 28 10 8-52-8 118h74V102z"
            fill="#282825"
            opacity="0.55"
          />
          {/* Coat Sleeve cuffs & strap tabs */}
          <path d="M52 248l26 8M222 256l26-8" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 241l16 5M222 246l16-5" stroke="#ECECE7" strokeWidth="2" strokeLinecap="round" opacity="0.4" />

          {/* Inner Matte Black Crewneck */}
          <path d="M126 98h48l6 44-30 28-30-28 6-44z" fill="#141413" stroke="#0D0D0D" strokeWidth="3" />

          {/* Crisp Popped Stand Collar & Notched Lapels */}
          <path
            d="M124 98l26 52-36 28-22-48 32-32z"
            fill="#52524D"
            stroke="#0D0D0D"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M176 98l-26 52 36 28 22-48-32-32z"
            fill="#52524D"
            stroke="#0D0D0D"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Stitched placket line & Horn buttons */}
          <path d="M150 150v192" stroke="#0D0D0D" strokeWidth="2.8" />
          <circle cx="132" cy="196" r="5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="168" cy="196" r="5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="132" cy="236" r="5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="168" cy="236" r="5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="132" cy="276" r="5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />
          <circle cx="168" cy="276" r="5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />

          {/* Welt Pockets */}
          <path d="M90 250l30 6v12l-30-6zM210 250l-30 6v12l30-6z" fill="#232321" stroke="#0D0D0D" strokeWidth="2.8" />

          {/* Crisp Cartoon Head */}
          <path d="M138 82h24v22h-24z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M126 62c0-18 10-28 24-28s24 10 24 28c0 16-10 26-24 26s-24-10-24-26z" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M122 58c0-20 12-32 28-32 16 0 28 12 28 28-8-8-18-10-28-8-10 2-18 6-28 12z" fill="#0D0D0D" />
          <circle cx="141" cy="61" r="2.6" fill="#0D0D0D" />
          <circle cx="159" cy="61" r="2.6" fill="#0D0D0D" />
          <path d="M144 73c4 2.5 8 2.5 12 0" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'hollow-cable-knit':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="80" ry="9" fill="#0D0D0D" opacity="0.1" />
          {/* Dark trouser base */}
          <path d="M98 318h104l10 56h-42l-20-32-20 32H88l10-56z" fill="#1C1C1A" stroke="#0D0D0D" strokeWidth="3.2" />

          {/* Chunky Ivory Heavyweight Cable-Knit Body */}
          <path
            d="M72 126c22-16 46-20 78-20s56 4 78 20l40 82c6 14-2 28-16 32l-26 6 6 82H68l6-82-26-6c-14-4-22-18-16-32l40-82z"
            fill="#F7F7F2"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Raglan shoulder & underarm shade */}
          <path d="M72 126l34 52M228 126l-34 52" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M76 236c-4-16 2-32 10-46l18 46zM224 236c4-16-2-32-10-46l-18 46z" fill="#DCDCD5" stroke="#0D0D0D" strokeWidth="2.6" strokeLinejoin="round" />

          {/* Thick Ribbed Crew Collar */}
          <path
            d="M118 104c18 22 46 22 64 0l6 12c-22 24-54 24-76 0z"
            fill="#E8E7E1"
            stroke="#0D0D0D"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M126 112v14M138 117v14M150 119v14M162 117v14M174 112v14" stroke="#0D0D0D" strokeWidth="2" />

          {/* Detailed Braided Cable Panels + Diamond Stitches */}
          <path
            d="M116 140c10 14-10 28 0 42s-10 28 0 42 10 28 0 42M150 136c12 16-12 32 0 48s-12 32 0 48 12 30 0 44M184 140c-10 14 10 28 0 42s10 28 0 42-10 28 0 42"
            stroke="#0D0D0D"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Subtle inner knit relief */}
          <path
            d="M133 156l8 12-8 12-8-12zM133 204l8 12-8 12-8-12zM167 156l8 12-8 12-8-12zM167 204l8 12-8 12-8-12z"
            fill="#E5E4DE"
            stroke="#0D0D0D"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Thick Ribbed Waist Hem & Sleeve Cuffs */}
          <rect x="68" y="302" width="164" height="24" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M84 302v24M100 302v24M116 302v24M132 302v24M150 302v24M168 302v24M184 302v24M200 302v24M216 302v24" stroke="#0D0D0D" strokeWidth="2" />

          {/* Cartoon Head */}
          <circle cx="150" cy="64" r="26" fill="#F2F2EC" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M120 74c-4-24 10-44 30-44s34 20 30 44c-6-16-15-24-30-24s-24 8-30 24z" fill="#232321" stroke="#0D0D0D" strokeWidth="2.6" />
          <path d="M137 64c3-4 7-4 10 0M153 64c3-4 7-4 10 0" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M144 74c4 2.5 8 2.5 12 0" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'drift-wool-scarf':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="78" ry="9" fill="#0D0D0D" opacity="0.1" />

          {/* Clean Matte Black Crewneck Base */}
          <path
            d="M78 142c20-12 44-16 72-16s52 4 72 16l34 156H44l34-156z"
            fill="#191917"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M84 224l12 74M216 224l-12 74" stroke="#ECECE7" strokeWidth="2" opacity="0.22" />

          {/* Cartoon Head */}
          <circle cx="150" cy="72" r="27" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M123 70c0-20 13-32 27-32 16 0 28 12 27 32-9-10-19-14-27-14s-18 4-27 14z" fill="#0D0D0D" />
          <circle cx="141" cy="72" r="2.6" fill="#0D0D0D" />
          <circle cx="159" cy="72" r="2.6" fill="#0D0D0D" />

          {/* Woven Brushed Lambswool Scarf — Dramatic Clear Draping & Twill Texture */}
          {/* Right back tail */}
          <path
            d="M154 148l56 14-14 174-44-6 2-182z"
            fill="#A8A8A2"
            stroke="#0D0D0D"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Herringbone/brushed wool weave hatches */}
          <path d="M168 190l24 6M166 220l24 6M164 250l24 6M162 280l24 6" stroke="#0D0D0D" strokeWidth="1.8" opacity="0.35" />

          {/* Left overlapping front tail */}
          <path
            d="M104 146l48 10-12 152-48-8 12-154z"
            fill="#D4D4CE"
            stroke="#0D0D0D"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path d="M112 190l26 6M109 220l26 6M106 250l26 6" stroke="#0D0D0D" strokeWidth="1.8" opacity="0.3" />

          {/* Twisted Tassel Fringe */}
          <path
            d="M96 302v24M106 303v25M116 305v24M126 306v24M136 308v22M158 331v22M168 332v23M178 333v23M188 335v22"
            stroke="#0D0D0D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Chunky Layered Neck Wrap */}
          <rect
            x="88"
            y="92"
            width="124"
            height="68"
            rx="28"
            fill="#C7C7C0"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          <path d="M102 118c32 10 66 10 96 0M106 138c28 8 60 8 88 0" stroke="#0D0D0D" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ember-pom-beanie':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="76" ry="9" fill="#0D0D0D" opacity="0.1" />

          {/* Relaxed Winter Sweater Shoulder & Neck */}
          <path
            d="M72 174c24-16 50-22 78-22s54 6 78 22l32 146H40l32-146z"
            fill="#282825"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M118 156c20 22 44 22 64 0" stroke="#0D0D0D" strokeWidth="3.2" fill="#ECECE7" />

          {/* Cartoon Character Face */}
          <circle cx="150" cy="122" r="31" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.4" />
          <circle cx="139" cy="126" r="3" fill="#0D0D0D" />
          <circle cx="161" cy="126" r="3" fill="#0D0D0D" />
          <path d="M144 139c4 3 8 3 12 0" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          {/* Oversized Hero Beanie Focus — Fluffy Pom-Pom + Vertical Ribbing + Micro-Fleece Cuff */}
          <circle cx="150" cy="40" r="20" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.5" />
          <path d="M138 32c6-4 14-4 20 0M136 44c5 5 12 7 18 4M148 26v8" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Ribbed Wool Crown */}
          <path
            d="M106 100c0-36 20-52 44-52s44 16 44 52H106z"
            fill="#141413"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          <path
            d="M122 58v40M136 51v47M150 48v50M164 51v47M178 58v40"
            stroke="#ECECE7"
            strokeWidth="2.2"
            opacity="0.35"
          />

          {/* Wide Folded Ribbed Cuff + Subtle Woven Label Tab */}
          <rect
            x="100"
            y="88"
            width="100"
            height="30"
            rx="10"
            fill="#232321"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          <path
            d="M114 88v30M128 88v30M142 88v30M158 88v30M172 88v30M186 88v30"
            stroke="#ECECE7"
            strokeWidth="2"
            opacity="0.32"
          />
          {/* Minimalist Woven Brand Tag on Cuff */}
          <rect x="166" y="96" width="18" height="14" rx="2" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );

    case 'field-wool-overshirt':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="80" ry="9" fill="#0D0D0D" opacity="0.1" />

          {/* Inner Ribbed Knit */}
          <path d="M96 130h108l18 190H78l18-190z" fill="#D8D8D1" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M132 132v186M150 132v186M168 132v186" stroke="#0D0D0D" strokeWidth="1.8" opacity="0.24" />

          {/* Structured Wool Twill Overshirt Left & Right Panels */}
          <path
            d="M84 128l44-10 10 206H58l26-196z"
            fill="#2C2C29"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M216 128l-44-10-10 206h80l-26-196z"
            fill="#2C2C29"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Pointed Shirt Collars */}
          <path d="M114 118l24 26-28 12z" fill="#3E3E3A" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          <path d="M186 118l-24 26 28 12z" fill="#3E3E3A" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          {/* Large Flapped Utility Chest Pockets */}
          <rect x="78" y="182" width="40" height="46" fill="#3E3E3A" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M78 196h40" stroke="#0D0D0D" strokeWidth="2.8" />
          <rect x="182" y="182" width="40" height="46" fill="#3E3E3A" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M182 196h40" stroke="#0D0D0D" strokeWidth="2.8" />
          {/* Horn buttons */}
          <circle cx="131" cy="186" r="4" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="131" cy="232" r="4" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="131" cy="278" r="4" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2" />

          {/* Cartoon Head */}
          <circle cx="150" cy="72" r="27" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path
            d="M118 66c-4-16 8-30 22-28 6-10 22-10 28 0 14-2 22 12 16 26-8-10-20-14-34-14s-24 6-32 16z"
            fill="#0D0D0D"
          />
          <circle cx="141" cy="72" r="2.6" fill="#0D0D0D" />
          <circle cx="159" cy="72" r="2.6" fill="#0D0D0D" />
          <path d="M144 84h12" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'wide-leg-wool-trousers':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="366" rx="90" ry="10" fill="#0D0D0D" opacity="0.12" />

          {/* Tucked Sweater Peek + Belt & Horn Button */}
          <path d="M98 46h104v44H98z" fill="#DFDFD8" stroke="#0D0D0D" strokeWidth="3.2" />
          <rect x="94" y="88" width="112" height="24" fill="#121210" stroke="#0D0D0D" strokeWidth="3" />
          <rect x="140" y="92" width="20" height="16" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.4" />
          {/* Belt loops */}
          <rect x="112" y="86" width="8" height="28" fill="#2A2A27" stroke="#0D0D0D" strokeWidth="2" />
          <rect x="180" y="86" width="8" height="28" fill="#2A2A27" stroke="#0D0D0D" strokeWidth="2" />

          {/* Wide-Leg Double-Pleated Wool Trousers */}
          <path
            d="M94 112h112l28 216h-66l-18-130-18 130H66l28-216z"
            fill="#1D1D1B"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Front Fly & Slanted Side Pockets */}
          <path d="M150 112v56c0 8-8 14-14 16" stroke="#ECECE7" strokeWidth="2" opacity="0.35" fill="none" />
          <path d="M92 124l-14 48M208 124l14 48" stroke="#ECECE7" strokeWidth="2" opacity="0.32" />
          {/* Crisp Double Pleat Lines */}
          <path d="M122 116l-16 196M178 116l16 196" stroke="#ECECE7" strokeWidth="2.2" opacity="0.35" />

          {/* Chunky Monochrome Sneakers */}
          <path d="M72 328h56v24H64c0-16 4-24 8-24z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M172 328h56c4 0 8 8 8 24h-64v-24z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M64 344h64M172 344h64" stroke="#0D0D0D" strokeWidth="3" />
        </svg>
      );

    case 'merino-crew-pullover':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="78" ry="9" fill="#0D0D0D" opacity="0.1" />
          <path d="M96 318h108l8 56H88z" fill="#141413" stroke="#0D0D0D" strokeWidth="3" />

          {/* Dense Charcoal Merino Crewneck Pullover */}
          <path
            d="M76 128c22-14 46-18 74-18s52 4 74 18l38 126-28 10-12-50v104H78V214l-12 50-28-10 38-126z"
            fill="#282826"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Saddle Shoulder Seams & Subtle Highlight */}
          <path d="M112 116l-28 58M188 116l28 58" stroke="#ECECE7" strokeWidth="2" opacity="0.28" />
          {/* Double-ribbed collar */}
          <path d="M118 112c18 22 46 22 64 0" stroke="#0D0D0D" strokeWidth="3.2" fill="#3B3B37" />
          <path d="M126 117v10M142 122v10M158 122v10M174 117v10" stroke="#ECECE7" strokeWidth="1.6" opacity="0.3" />
          {/* Ribbed cuffs & hem */}
          <rect x="78" y="294" width="144" height="24" fill="#1C1C1A" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M94 294v24M112 294v24M130 294v24M150 294v24M170 294v24M188 294v24M206 294v24" stroke="#ECECE7" strokeWidth="1.6" opacity="0.25" />

          {/* Cartoon Head */}
          <circle cx="150" cy="68" r="27" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M122 64c6-20 22-26 38-22 14 4 20 18 18 30-10-12-26-14-56-8z" fill="#0D0D0D" />
          <circle cx="141" cy="68" r="2.6" fill="#0D0D0D" />
          <circle cx="159" cy="68" r="2.6" fill="#0D0D0D" />
          <path d="M144 80c4 2 8 2 12 0" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'monolith-long-overcoat':
    default:
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="378" rx="82" ry="10" fill="#0D0D0D" opacity="0.14" />
          <path
            d="M84 112c20-12 42-16 66-16s46 4 66 16l34 228-98-12-98 12 30-228z"
            fill="#1D1D1B"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Center coat vent, storm lapels & buttons */}
          <path d="M120 104l30 68 30-68" stroke="#ECECE7" strokeWidth="2.5" fill="none" opacity="0.5" />
          <path d="M150 172v156" stroke="#ECECE7" strokeWidth="2" opacity="0.28" />
          <path d="M90 220h34M176 220h34" stroke="#ECECE7" strokeWidth="2.4" opacity="0.35" />
          <circle cx="140" cy="204" r="4" fill="#ECECE7" />
          <circle cx="160" cy="204" r="4" fill="#ECECE7" />
          <circle cx="140" cy="242" r="4" fill="#ECECE7" />
          <circle cx="160" cy="242" r="4" fill="#ECECE7" />

          <circle cx="150" cy="64" r="26" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M122 58c0-18 12-28 28-28s28 10 28 28z" fill="#0D0D0D" />
          <circle cx="141" cy="66" r="2.6" fill="#0D0D0D" />
          <circle cx="159" cy="66" r="2.6" fill="#0D0D0D" />
        </svg>
      );
  }
};

/**
 * Large cartoonish monochrome vector illustration for the WARM VIBES mid-page editorial banner.
 * Sharp knitwear ribbing, tailored wool overshirt pockets & seams, and relaxed editorial expression.
 */
export const WarmVibesVectorBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 640 440"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      {/* Minimal breeze accents */}
      <path d="M60 110h64M84 128h46M48 310h72" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" opacity="0.15" />

      {/* Heavyweight Ribbed Ash Knit Sweater */}
      <path
        d="M256 230c30-22 68-28 110-26 38 2 76 12 104 34l48 202H208l48-210z"
        fill="#A9A9A2"
        stroke="#0D0D0D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Thick ribbed collar & knit lines */}
      <path d="M316 208c24 24 64 24 88 0" stroke="#0D0D0D" strokeWidth="4" fill="#C4C4BC" />
      <path
        d="M324 238v198M344 236v200M364 236v200M384 238v198"
        stroke="#0D0D0D"
        strokeWidth="2.4"
        opacity="0.38"
      />

      {/* Open Charcoal Wool Overshirt with Tailored Collars & Chest Pockets */}
      <path
        d="M238 222l78-16-24 234H170l68-218z"
        fill="#1E1E1C"
        stroke="#0D0D0D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M480 222l-76-16 24 234h128l-76-218z"
        fill="#1E1E1C"
        stroke="#0D0D0D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Shirt Lapels & Pockets */}
      <path d="M292 208l26 42-48 20zM428 208l-26 42 48 20z" fill="#32322F" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="210" y="308" width="54" height="62" fill="#292926" stroke="#0D0D0D" strokeWidth="3" />
      <path d="M210 326h54" stroke="#0D0D0D" strokeWidth="2.8" />
      <rect x="444" y="308" width="54" height="62" fill="#292926" stroke="#0D0D0D" strokeWidth="3" />
      <path d="M444 326h54" stroke="#0D0D0D" strokeWidth="2.8" />

      {/* Expressive Cartoon Face looking left */}
      <path d="M332 182h52v48h-52z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.8" />
      <path
        d="M296 140c0-46 32-74 72-74s70 28 70 72c0 44-28 70-68 70-44 0-74-24-74-68z"
        fill="#F5F5F3"
        stroke="#0D0D0D"
        strokeWidth="4"
      />
      <path
        d="M286 122c-16-20-6-48 16-54 6-24 34-34 56-24 22-14 54-6 64 18 22 4 32 30 20 50 10 18-2 42-22 44-4-22-16-38-36-46-24-10-48-4-68 12-10 8-20 8-30 0z"
        fill="#0D0D0D"
      />
      <circle cx="332" cy="142" r="4.5" fill="#0D0D0D" />
      <circle cx="372" cy="142" r="4.5" fill="#0D0D0D" />
      <path d="M320 128c8-5 16-5 24-2M364 128c8-3 16-3 22 2" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M346 146c-5 10-7 16 2 19" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M336 178c10 6 24 6 32 0" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Warm Cocoa Mug */}
      <g transform="translate(216, 304)">
        <path d="M8-18c-4-8 4-14 0-22M24-20c-4-8 4-14 0-22" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.55" />
        <rect x="0" y="0" width="44" height="52" rx="6" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.5" />
        <path d="M44 12h12c6 0 10 4 10 12s-4 12-10 12H44" stroke="#0D0D0D" strokeWidth="3.5" fill="none" />
      </g>
    </svg>
  );
};
