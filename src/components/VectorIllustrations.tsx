import React from 'react';

interface ProductVectorProps {
  productId: string;
  className?: string;
}

/**
 * Full-body striding cartoon vector hero model matching the exact editorial pose from the reference layout.
 * Transparent background with bold #0D0D0D ink strokes and opaque fills so HEATH letters pass cleanly behind.
 */
export const HeroVectorModel: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 420 620"
      className={`h-full w-auto select-none ${className}`}
      aria-label="Cartoon vector illustration of winter fashion model striding in long brushed wool overcoat"
    >
      {/* Subtle cartoon ground shadow directly beneath stride */}
      <ellipse cx="212" cy="592" rx="142" ry="13" fill="#0D0D0D" opacity="0.14" />

      {/* Back Striding Leg & Sneaker (Left/Back foot stepping off heel) */}
      <g>
        <path
          d="M174 374l-56 146 38 14 58-140z"
          fill="#151513"
          stroke="#0D0D0D"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Back Sneaker */}
        <path
          d="M114 514l36 14-6 30c-12 22-30 22-40 12-8-8-4-26 10-56z"
          fill="#9E9E98"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Sneaker white sole */}
        <path
          d="M101 564c12 12 28 12 40-6l6 8c-12 20-32 22-48 8z"
          fill="#F5F5F3"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Sneaker laces/detail */}
        <path d="M124 532l12 6M120 542l12 6" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Front Striding Leg & Sneaker (Right/Forward plant) */}
      <g>
        <path
          d="M214 366l58 186h-48l-46-168z"
          fill="#0F0F0E"
          stroke="#0D0D0D"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Pant crease line */}
        <path d="M226 408l28 122" stroke="#ECECE7" strokeWidth="2.2" strokeLinecap="round" opacity="0.28" />
        {/* Front Sneaker */}
        <path
          d="M224 550h46c26 0 42 12 42 26v10h-92v-36z"
          fill="#B0B0AA"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Front sneaker sole */}
        <rect
          x="218"
          y="578"
          width="96"
          height="11"
          rx="4"
          fill="#F5F5F3"
          stroke="#0D0D0D"
          strokeWidth="3.5"
        />
        <path d="M270 554l8 12M280 558l6 10" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Long Flowing Winter Overcoat / Trench Body */}
      <g>
        {/* Inner coat back flap */}
        <path
          d="M174 148l-68 294 64 14 28-112z"
          fill="#262624"
          stroke="#0D0D0D"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Main Structured Charcoal Overcoat */}
        <path
          d="M196 124c22-4 46 8 54 30l12 184-16 112-104-12 36-298c4-10 10-14 18-16z"
          fill="#4A4A46"
          stroke="#0D0D0D"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Shading folds on coat */}
        <path
          d="M188 228l-28 196M222 256l-10 176"
          stroke="#0D0D0D"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* Tall Popped Trench Collar */}
        <path
          d="M196 116l32-12 18 28-30 24z"
          fill="#5C5C57"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Back Sleeve tucked toward pocket */}
        <path
          d="M214 146c18 6 24 28 16 74l-18 66c-4 10-20 8-22-4l-14-70c-4-32 14-72 38-66z"
          fill="#595954"
          stroke="#0D0D0D"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Pocket slit + tucked cartoon hand */}
        <path d="M188 284l28 8" stroke="#0D0D0D" strokeWidth="3.5" strokeLinecap="round" />
        {/* Coat buttons */}
        <circle cx="246" cy="208" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
        <circle cx="248" cy="242" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
      </g>

      {/* Side-Profile Cartoon Head & Knit Cap / Beanie */}
      <g>
        {/* Neck */}
        <path
          d="M214 96h24l4 28-30 4z"
          fill="#DFDFD8"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Face Profile facing slightly downward-right like reference stride */}
        <path
          d="M222 48c20 0 34 12 36 30l7 14c2 4-2 8-7 8l2 10c-2 8-10 12-22 12-16 0-28-12-28-34 0-24 10-40 12-40z"
          fill="#ECECE7"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Thoughtful cartoon eye & brow */}
        <path d="M244 76c4-2 8-1 10 2" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <circle cx="249" cy="83" r="2.6" fill="#0D0D0D" />
        {/* Ear */}
        <path d="M222 78c-6 0-8 14 0 16" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" fill="#DFDFD8" />
        {/* Hair peeking at nape */}
        <path d="M202 74c2 16 10 28 18 30l-4-24z" fill="#0D0D0D" />
        {/* Sleek Black Cartoon Beanie / Cap */}
        <path
          d="M198 68c-4-28 16-44 40-40 18 3 26 16 26 30l-66 10z"
          fill="#1A1A18"
          stroke="#0D0D0D"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Cap visor / cuff brim pointing forward */}
        <path
          d="M200 66l64-10c12 0 18 8 10 12l-70 10z"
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
 * Rich monochrome cartoonish editorial vector illustrations for Hearth & Hollow Winter.
 * Crisp ink linework (#0D0D0D), soft charcoal shading, playful proportions, and cozy winter textures.
 */
export const ProductVectorArt: React.FC<ProductVectorProps> = ({ productId, className = '' }) => {
  switch (productId) {
    case 'alpine-wool-coat':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          {/* Soft studio shadow & snow flecks */}
          <ellipse cx="150" cy="364" rx="74" ry="11" fill="#0D0D0D" opacity="0.12" />
          <circle cx="52" cy="84" r="3" fill="#0D0D0D" opacity="0.25" />
          <circle cx="246" cy="126" r="4" fill="#0D0D0D" opacity="0.2" />
          <path d="M236 74l6 6m0-6l-6 6" stroke="#0D0D0D" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />

          {/* Legs & chunky cartoon boots */}
          <path d="M122 292v58h-16v-58z" fill="#1C1C1A" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          <path d="M174 292v58h-16v-58z" fill="#1C1C1A" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          <path d="M96 346c0-9 10-12 28-12h6v18H92c0-4 2-6 4-6z" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          <path d="M156 334h18c18 0 28 3 28 12v6h-46v-18z" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          <path d="M92 352h38M156 352h46" stroke="#F5F5F3" strokeWidth="2.5" />

          {/* Coat Body — Brushed Charcoal Double-Breasted */}
          <path
            d="M100 120c10-12 30-16 50-16s40 4 50 16l26 112-22 10-8-46 6 106H98l6-106-8 46-22-10 26-112z"
            fill="#343431"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Shading half */}
          <path d="M150 104c-20 0-40 4-50 16l-26 112 22 10 8-46-6 106h52V104z" fill="#232321" opacity="0.45" />
          {/* Inner turtleneck */}
          <path d="M132 96h36l4 26-22 18-22-18 4-26z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          {/* Tall popped lapels */}
          <path d="M130 108l20 34-28 20-18-32z" fill="#4A4A46" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          <path d="M170 108l-20 34 28 20 18-32z" fill="#4A4A46" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
          {/* Double-breasted buttons */}
          <circle cx="136" cy="186" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
          <circle cx="164" cy="186" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
          <circle cx="136" cy="216" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
          <circle cx="164" cy="216" r="4.5" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="2.2" />
          {/* Cartoon Pocket hands */}
          <path d="M104 224h24M172 224h24" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" />

          {/* Cartoon Character Head */}
          <path d="M124 72c0-20 12-32 26-32s26 12 26 32c0 18-11 30-26 30s-26-12-26-30z" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          {/* Hair swoosh */}
          <path d="M120 66c0-22 14-36 32-36 16 0 28 10 28 28-8-8-18-10-30-8-12 2-20 8-30 16z" fill="#0D0D0D" />
          {/* Eyes & chill grin */}
          <circle cx="141" cy="70" r="2.8" fill="#0D0D0D" />
          <circle cx="159" cy="70" r="2.8" fill="#0D0D0D" />
          <path d="M144 83c4 3 10 3 13 0" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'hollow-cable-knit':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="364" rx="74" ry="11" fill="#0D0D0D" opacity="0.12" />
          <path d="M46 132c8-6 14-4 20 2" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          <path d="M238 112c6-5 12-4 16 2" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" opacity="0.3" />

          {/* Trousers */}
          <path d="M112 278h76l8 74h-32l-14-48-14 48H104l8-74z" fill="#232321" stroke="#0D0D0D" strokeWidth="3.2" strokeLinejoin="round" />

          {/* Oversized Chunky Ivory Cable-Knit Sweater */}
          <path
            d="M88 122c18-14 38-16 62-16s44 2 62 16l34 62c6 12 2 24-10 28l-22 6 4 68H82l4-68-22-6c-12-4-16-16-10-28l34-62z"
            fill="#F5F5F3"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Cozy crossed sleeves hugging warmth */}
          <path d="M64 204c24 10 56 14 86 10M236 204c-24 10-56 14-86 10" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Ribbed collar & hem */}
          <path d="M126 102c14 14 34 14 48 0" stroke="#0D0D0D" strokeWidth="3.5" fill="#ECECE7" />
          <path d="M84 268h132v18H84z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M98 268v18M114 268v18M130 268v18M150 268v18M170 268v18M186 268v18M202 268v18" stroke="#0D0D0D" strokeWidth="2" />

          {/* Expressive Cable Braid Loops */}
          <path
            d="M122 132c8 12-8 24 0 36s-8 24 0 36 8 24 0 36M150 128c10 14-10 26 0 40s-10 26 0 40 10 24 0 38M178 132c-8 12 8 24 0 36s8 24 0 36-8 24 0 36"
            stroke="#0D0D0D"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Cartoon Head */}
          <path d="M124 72c0-20 12-32 26-32s26 12 26 32c0 17-11 29-26 29s-26-12-26-29z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" />
          {/* Cozy Bob / Tousled Hair */}
          <path d="M118 82c-4-26 10-48 32-48s36 22 32 48c-6-18-16-28-32-28s-26 10-32 28z" fill="#232321" stroke="#0D0D0D" strokeWidth="2.8" />
          {/* Happy squinting eyes */}
          <path d="M137 70c3-4 7-4 10 0M155 70c3-4 7-4 10 0" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M145 82c4 3 8 3 11 0" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'drift-wool-scarf':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="364" rx="70" ry="10" fill="#0D0D0D" opacity="0.12" />
          {/* Wind breeze swirl */}
          <path d="M220 146c18-8 34-4 38 6 4 8-8 16-18 10" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.4" />

          {/* Simple dark crewneck body */}
          <path
            d="M92 148c16-10 36-14 58-14s42 4 58 14l26 128H66l26-128z"
            fill="#1D1D1B"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Cartoon Head peeking over big scarf */}
          <circle cx="150" cy="84" r="28" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M122 82c0-22 14-34 28-34 17 0 29 14 28 34-10-12-20-16-28-16s-18 4-28 16z" fill="#0D0D0D" />
          <circle cx="140" cy="82" r="2.8" fill="#0D0D0D" />
          <circle cx="160" cy="82" r="2.8" fill="#0D0D0D" />
          {/* Cozy rosy cheek lines */}
          <path d="M132 90h6M162 90h6" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" opacity="0.45" />

          {/* Oversized Fluttering Drifted Scarf + Tails */}
          <path
            d="M148 146l48 12-16 146-36-4 4-154z"
            fill="#B8B8B2"
            stroke="#0D0D0D"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M114 146l36 8-12 128-38-6 14-130z"
            fill="#D4D4CE"
            stroke="#0D0D0D"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Fringe tassels */}
          <path
            d="M104 276v18M114 277v19M124 279v18M134 280v18M148 300v18M158 302v18M168 303v18M176 304v18"
            stroke="#0D0D0D"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Big chunky neck loop */}
          <rect
            x="96"
            y="96"
            width="108"
            height="58"
            rx="24"
            fill="#C9C9C3"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          {/* Soft folds on scarf */}
          <path d="M112 118c26 8 54 8 76 0M116 136c22 6 48 6 68 0" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ember-pom-beanie':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="364" rx="70" ry="10" fill="#0D0D0D" opacity="0.12" />
          <path d="M58 68l5 5m0-5l-5 5M244 92l6 6m0-6l-6 6" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" opacity="0.35" />

          {/* Charcoal Pullover */}
          <path
            d="M90 148c18-12 38-16 60-16s42 4 60 16l26 134H64l26-134z"
            fill="#2E2E2B"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M126 134c14 14 34 14 48 0" stroke="#0D0D0D" strokeWidth="3.2" fill="#ECECE7" />

          {/* Cartoon Face */}
          <circle cx="150" cy="100" r="28" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <circle cx="140" cy="104" r="2.8" fill="#0D0D0D" />
          <circle cx="160" cy="104" r="2.8" fill="#0D0D0D" />
          <path d="M144 115c4 3 8 3 12 0" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          {/* Big Fluffy Pom-Pom */}
          <circle cx="150" cy="34" r="16" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M142 26c4-3 10-3 14 0M139 36c3 4 9 6 14 4" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Ribbed Beanie Crown + Wide Turn-Up Cuff */}
          <path
            d="M114 82c0-28 16-42 36-42s36 14 36 42H114z"
            fill="#141413"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          <path d="M132 45v36M150 40v41M168 45v36" stroke="#ECECE7" strokeWidth="2" opacity="0.35" />
          <rect
            x="108"
            y="72"
            width="84"
            height="24"
            rx="8"
            fill="#222220"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          <path d="M122 72v24M136 72v24M150 72v24M164 72v24M178 72v24" stroke="#ECECE7" strokeWidth="1.8" opacity="0.3" />
        </svg>
      );

    case 'field-wool-overshirt':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="364" rx="74" ry="10" fill="#0D0D0D" opacity="0.12" />
          {/* Inner sweater */}
          <path d="M96 138h108l20 144H76l20-144z" fill="#D5D5CF" stroke="#0D0D0D" strokeWidth="3.2" />
          {/* Open Boxy Wool Overshirt Panels */}
          <path d="M92 132l36-8 10 158H68l24-150z" fill="#2A2A28" stroke="#0D0D0D" strokeWidth="3.4" strokeLinejoin="round" />
          <path d="M208 132l-36-8-10 158h70l-24-150z" fill="#2A2A28" stroke="#0D0D0D" strokeWidth="3.4" strokeLinejoin="round" />
          {/* Oversized chest pockets */}
          <rect x="86" y="182" width="32" height="36" fill="#3B3B38" stroke="#0D0D0D" strokeWidth="2.8" />
          <rect x="182" y="182" width="32" height="36" fill="#3B3B38" stroke="#0D0D0D" strokeWidth="2.8" />
          {/* Cartoon Curly Head */}
          <circle cx="150" cy="84" r="28" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path
            d="M118 76c-4-16 8-30 22-28 6-10 22-10 28 0 14-2 22 12 16 26-8-10-20-14-34-14s-24 6-32 16z"
            fill="#0D0D0D"
          />
          <circle cx="140" cy="84" r="2.8" fill="#0D0D0D" />
          <circle cx="160" cy="84" r="2.8" fill="#0D0D0D" />
          <path d="M144 96h12" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'wide-leg-wool-trousers':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="360" rx="82" ry="11" fill="#0D0D0D" opacity="0.12" />
          {/* Waistband & tucked knit */}
          <path d="M108 66h84v52h-84z" fill="#D8D8D2" stroke="#0D0D0D" strokeWidth="3.2" />
          <rect x="104" y="114" width="92" height="22" fill="#0D0D0D" />
          <rect x="142" y="118" width="16" height="14" fill="#ECECE7" />
          {/* Dramatic Wide-Leg Melton Trousers */}
          <path
            d="M104 136h92l24 188h-60l-10-108-10 108H80l24-188z"
            fill="#1F1F1D"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Deep tailored trouser pleats */}
          <path d="M126 140l-12 160M174 140l12 160" stroke="#ECECE7" strokeWidth="2" opacity="0.35" />
          {/* Chunky minimalist winter sneakers */}
          <path d="M84 324h52v22H76c0-14 4-22 8-22z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M164 324h52c4 0 8 8 8 22h-60v-22z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M76 340h60M164 340h60" stroke="#0D0D0D" strokeWidth="2.8" />
        </svg>
      );

    case 'merino-crew-pullover':
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="364" rx="70" ry="10" fill="#0D0D0D" opacity="0.12" />
          {/* Sleek charcoal pullover */}
          <path
            d="M88 134c18-12 38-16 62-16s44 4 62 16l28 118-24 8-10-44v74H94v-74l-10 44-24-8 28-118z"
            fill="#232321"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Ribbed neck & cuffs */}
          <path d="M122 122c16 18 40 18 56 0" stroke="#ECECE7" strokeWidth="2.5" fill="none" opacity="0.45" />
          <path d="M94 272h112v18H94z" fill="#181816" stroke="#0D0D0D" strokeWidth="3" />
          {/* Cartoon Head */}
          <circle cx="150" cy="78" r="28" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M122 72c6-20 22-26 38-22 14 4 20 18 18 30-10-12-26-14-56-8z" fill="#0D0D0D" />
          <circle cx="141" cy="78" r="2.8" fill="#0D0D0D" />
          <circle cx="159" cy="78" r="2.8" fill="#0D0D0D" />
          <path d="M144 90c4 2 8 2 12 0" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'monolith-long-overcoat':
    default:
      return (
        <svg viewBox="0 0 300 400" className={`w-full h-full ${className}`} aria-hidden="true">
          <ellipse cx="150" cy="366" rx="76" ry="11" fill="#0D0D0D" opacity="0.14" />
          {/* Windswept coat silhouette */}
          <path
            d="M104 114c14-10 30-14 46-14s32 4 46 14l26 218-72-10-72 10 26-218z"
            fill="#171715"
            stroke="#0D0D0D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M126 110l24 58 24-58" stroke="#ECECE7" strokeWidth="2.4" fill="none" opacity="0.5" />
          <circle cx="150" cy="68" r="26" fill="#F5F5F3" stroke="#0D0D0D" strokeWidth="3.2" />
          <path d="M122 62c0-18 12-28 28-28s28 10 28 28z" fill="#0D0D0D" />
          <circle cx="141" cy="70" r="2.8" fill="#0D0D0D" />
          <circle cx="159" cy="70" r="2.8" fill="#0D0D0D" />
        </svg>
      );
  }
};

/**
 * Large cartoonish monochrome vector illustration for the WARM VIBES mid-page editorial banner.
 * Framed to sit on the right half of the #C9C9C7 grey canvas looking toward the left typography.
 */
export const WarmVibesVectorBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 640 440"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      {/* Subtle cartoon winter breeze lines */}
      <path d="M60 110h64M84 128h46M48 310h72" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" opacity="0.16" />
      <circle cx="176" cy="86" r="4" fill="#0D0D0D" opacity="0.18" />
      <circle cx="546" cy="96" r="5" fill="#0D0D0D" opacity="0.15" />

      {/* Inner Heavyweight Ash Knit Sweater */}
      <path
        d="M258 232c30-22 68-28 108-26 38 2 76 12 104 34l46 200H210l48-208z"
        fill="#A8A8A2"
        stroke="#0D0D0D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Knit texture ribs */}
      <path
        d="M326 238v198M354 236v200M382 238v198"
        stroke="#0D0D0D"
        strokeWidth="2.4"
        opacity="0.35"
      />

      {/* Open Charcoal Wool Overshirt Panels */}
      <path
        d="M242 226l78-16-24 230H174l68-214z"
        fill="#1E1E1C"
        stroke="#0D0D0D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M478 226l-76-16 24 230h128l-76-214z"
        fill="#1E1E1C"
        stroke="#0D0D0D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Collar & pocket details */}
      <path d="M294 212l26 38-46 18zM428 212l-26 38 46 18z" fill="#2F2F2C" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />

      {/* Neck & Expressive Cartoon Character Face looking left */}
      <path d="M332 184h52v48h-52z" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.8" />
      <path
        d="M296 140c0-46 32-74 72-74s70 28 70 72c0 44-28 70-68 70-44 0-74-24-74-68z"
        fill="#F5F5F3"
        stroke="#0D0D0D"
        strokeWidth="4"
      />
      {/* Tousled Curly Cartoon Hair */}
      <path
        d="M286 122c-16-20-6-48 16-54 6-24 34-34 56-24 22-14 54-6 64 18 22 4 32 30 20 50 10 18-2 42-22 44-4-22-16-38-36-46-24-10-48-4-68 12-10 8-20 8-30 0z"
        fill="#0D0D0D"
      />
      {/* Eyes looking left toward WARM VIBES */}
      <circle cx="332" cy="142" r="4.5" fill="#0D0D0D" />
      <circle cx="372" cy="142" r="4.5" fill="#0D0D0D" />
      <path d="M320 128c8-5 16-5 24-2M364 128c8-3 16-3 22 2" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Stylized nose & calm smile */}
      <path d="M346 146c-5 10-7 16 2 19" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M336 178c10 6 24 6 32 0" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Steaming Coffee / Cocoa Cup held casually */}
      <g transform="translate(216, 300)">
        <path d="M8-18c-4-8 4-14 0-22M24-20c-4-8 4-14 0-22" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.55" />
        <rect x="0" y="0" width="44" height="52" rx="6" fill="#ECECE7" stroke="#0D0D0D" strokeWidth="3.5" />
        <path d="M44 12h12c6 0 10 4 10 12s-4 12-10 12H44" stroke="#0D0D0D" strokeWidth="3.5" fill="none" />
      </g>
    </svg>
  );
};
