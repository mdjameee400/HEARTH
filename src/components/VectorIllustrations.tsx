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
      {/* Soft grounded studio shadow ellipse spanning push-off toe to front foot */}
      <ellipse cx="222" cy="591" rx="124" ry="10" fill="#0D0D0D" opacity="0.13" />

      {/* Back Striding Trouser Leg + Natural Heel-Lift Push-Off Sneaker (Facing Right) */}
      <g>
        <path
          d="M180 364 C156 418, 132 472, 108 522 L152 536 C176 484, 198 430, 218 372 Z"
          fill="#161614"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M162 422 L130 502" stroke="#ECECE7" strokeWidth="1.8" strokeLinecap="round" opacity="0.22" />

        {/* Back Sneaker — Heel lifted behind, angled forward-down onto push-off toe */}
        <path
          d="M110 521 L148 534 C158 548, 166 562, 168 574 C169 581, 162 585, 152 582 C136 575, 118 558, 104 540 C102 534, 104 526, 110 521 Z"
          fill="#B6B6AF"
          stroke="#0D0D0D"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Clean White Outsole along underside from lifted heel down to grounded forefoot/toe */}
        <path
          d="M102 538 C116 558, 134 574, 152 582 C160 585, 168 584, 169 576 L172 581 C171 589, 161 592, 149 588 C128 579, 109 560, 97 542 Z"
          fill="#F5F5F3"
          stroke="#0D0D0D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Sneaker collar, side panel & forward lace ticks */}
        <path d="M120 538 C130 550, 140 560, 154 568" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M148 542 L154 540 M153 551 L159 549" stroke="#0D0D0D" strokeWidth="2.1" strokeLinecap="round" />
      </g>

      {/* Front Striding Trouser Leg + Grounded Court Sneaker (Facing Right) */}
      <g>
        <path
          d="M220 356 C240 422, 256 492, 266 556 L216 556 C206 494, 190 428, 178 366 Z"
          fill="#0F0F0D"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M222 408 L242 534" stroke="#ECECE7" strokeWidth="1.9" strokeLinecap="round" opacity="0.26" />
        {/* Trouser cuff */}
        <path d="M214 552 C232 556, 250 556, 268 552" stroke="#0D0D0D" strokeWidth="3.2" strokeLinecap="round" />

        {/* Front Sneaker — Flat grounded low-top leather court silhouette */}
        <path
          d="M216 553 L258 552 C268 560, 288 564, 304 566 C316 568, 320 574, 318 580 L214 580 C212 570, 213 560, 216 553 Z"
          fill="#C2C2BB"
          stroke="#0D0D0D"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Flat Cushioned Outsole */}
        <path
          d="M212 579 L319 579 C321 584, 317 588, 310 588 L216 588 C211 588, 210 583, 212 579 Z"
          fill="#F5F5F3"
          stroke="#0D0D0D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Quarter panel seam & lace ticks */}
        <path d="M226 556 C232 566, 242 572, 258 572 L284 572" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M266 557 L272 563 M276 560 L282 565" stroke="#0D0D0D" strokeWidth="2.1" strokeLinecap="round" />
      </g>

      {/* Flowing Brushed Wool Overcoat — Smooth Organic Tailoring */}
      <g>
        {/* Inside Back Coat Flap swinging dynamically behind */}
        <path
          d="M178 140 L102 442 C126 452, 152 456, 174 456 L202 336 Z"
          fill="#242422"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Main Coat Body */}
        <path
          d="M198 118 C224 114, 248 128, 258 156 C266 226, 266 320, 254 452 C214 456, 172 452, 144 440 L182 134 C186 124, 191 120, 198 118 Z"
          fill="#4E4E49"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Right-edge studio highlight */}
        <path
          d="M247 154 C256 226, 256 322, 246 446 L230 446 C238 326, 240 232, 234 156 Z"
          fill="#61615B"
        />
        {/* Tailored coat seams */}
        <path
          d="M188 240 L166 426 M228 240 L220 434"
          stroke="#0D0D0D"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Tall Storm Collar & Notched Lapel */}
        <path
          d="M198 112 L234 102 L252 130 L222 154 Z"
          fill="#62625C"
          stroke="#0D0D0D"
          strokeWidth="3.3"
          strokeLinejoin="round"
        />
        <path
          d="M236 136 L256 174 L236 188 L226 150 Z"
          fill="#3B3B37"
          stroke="#0D0D0D"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Clean Coat Buttons */}
        <circle cx="251" cy="208" r="4" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.1" />
        <circle cx="253" cy="242" r="4" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.1" />
        <circle cx="254" cy="276" r="4" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.1" />

        {/* Sleek Angled Welt Pocket Opening */}
        <path
          d="M196 296 L228 286"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinecap="round"
        />

        {/* Organic Shoulder-to-Sleeve Drape with Natural Hand Sliding Into Pocket */}
        <path
          d="M204 140 C222 142, 230 162, 224 202 C219 234, 214 260, 210 282 L182 276 C182 246, 184 208, 188 174 C190 152, 195 140, 204 140 Z"
          fill="#5C5C56"
          stroke="#0D0D0D"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Natural sleeve cuff line */}
        <path d="M184 268 L210 274" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
        {/* Subtle Hand/Fingers sliding into welt pocket */}
        <path
          d="M188 278 C189 292, 202 296, 212 290 L214 282 Z"
          fill="#E5E5DF"
          stroke="#0D0D0D"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Side-Profile Cartoon Head & Knit Cap */}
      <g>
        <path
          d="M216 94 H240 L245 120 L214 125 Z"
          fill="#E5E5DF"
          stroke="#0D0D0D"
          strokeWidth="3.3"
          strokeLinejoin="round"
        />
        <path
          d="M225 46 C245 46, 259 58, 261 76 L268 90 C270 94, 266 98, 261 98 L263 108 C261 116, 253 120, 241 120 C225 120, 213 108, 213 86 C213 62, 223 46, 225 46 Z"
          fill="#F2F2EC"
          stroke="#0D0D0D"
          strokeWidth="3.3"
          strokeLinejoin="round"
        />
        <path d="M246 74 C250 72, 254 73, 256 76" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="251" cy="81" r="2.5" fill="#0D0D0D" />
        <path d="M224 76 C218 76, 216 90, 224 92" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" fill="#E5E5DF" />
        <path d="M204 72 C206 88, 214 100, 222 102 L218 78 Z" fill="#0D0D0D" />
        {/* Ribbed Cap Crown + Visor */}
        <path
          d="M200 66 C196 38, 216 22, 240 26 C258 29, 266 42, 266 56 L200 66 Z"
          fill="#1A1A18"
          stroke="#0D0D0D"
          strokeWidth="3.3"
          strokeLinejoin="round"
        />
        <path d="M220 33 L224 61 M238 30 L242 57 M253 36 L257 57" stroke="#ECECE7" strokeWidth="1.6" opacity="0.25" />
        <path
          d="M202 64 L266 54 C278 54, 284 62, 276 66 L206 76 Z"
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
