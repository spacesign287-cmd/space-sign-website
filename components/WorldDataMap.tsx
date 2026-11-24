import React from 'react';

const continents = [
  'M24 50 L40 40 L80 40 L104 40 L170 34 L200 40 L230 60 L250 80 L230 90 L220 96 L210 110 L200 130 L194 130 L180 120 L166 128 L150 136 L140 132 L130 120 L110 100 L110 84 L90 64 L60 60 L30 70 Z',
  'M206 164 L216 156 L236 160 L256 170 L270 184 L290 192 L284 206 L264 230 L252 248 L244 256 L236 260 L230 270 L224 284 L216 284 L214 270 L218 250 L220 220 L208 208 L200 190 L202 176 Z',
  'M340 108 L342 94 L360 82 L364 78 L368 74 L376 66 L370 56 L390 42 L410 40 L420 48 L416 60 L420 70 L436 70 L440 84 L420 90 L416 98 L400 100 L390 104 L384 90 L366 94 L356 106 Z',
  'M326 150 L328 136 L348 108 L380 106 L400 116 L424 118 L430 132 L446 156 L462 158 L444 182 L440 200 L430 220 L424 232 L412 248 L396 248 L384 216 L378 182 L370 170 L344 170 Z',
  'M412 98 L452 98 L460 120 L474 130 L480 130 L496 132 L504 142 L514 164 L520 154 L530 140 L540 136 L546 140 L554 148 L560 156 L566 178 L572 164 L578 150 L576 138 L594 134 L602 118 L602 102 L616 94 L622 86 L630 76 L642 70 L660 60 L680 56 L700 48 L720 44 L720 32 L680 32 L640 28 L580 26 L530 28 L490 36 L456 40 L432 44 L420 60 L416 80 Z',
  'M508 224 L524 216 L540 204 L554 204 L564 202 L570 210 L580 224 L586 236 L580 254 L570 256 L560 256 L550 250 L538 244 L510 248 L506 232 Z',
  'M270 60 L300 44 L316 40 L324 28 L300 14 L270 14 L254 16 L260 36 L270 50 Z',
  'M348 80 L356 74 L354 64 L350 64 L348 70 Z',
  'M312 52 L332 48 L332 52 L316 54 Z',
  'M620 114 L632 110 L642 98 L648 92 L644 102 L636 110 L624 116 Z',
  'M550 170 L570 190 L590 196 L620 196 L640 196 L640 184 L620 180 L600 176 L580 176 L560 170 Z',
  'M622 182 L642 186 L660 192 L662 198 L642 198 L626 190 Z',
  'M446 204 L460 210 L460 230 L450 230 L446 216 Z',
  'M692 270 L704 262 L716 254 L712 260 L704 268 L696 274 Z',
  'M176 144 L184 150 L194 160 L206 164 L202 162 L192 152 L180 146 Z',
];

interface Marker {
  label: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  width: number;
}

const markers: Marker[] = [
  { label: 'USA', x: 164, y: 102, labelX: 164, labelY: 124, width: 46 },
  { label: 'KSA', x: 450, y: 140, labelX: 442, labelY: 160, width: 46 },
  { label: 'UAE', x: 470, y: 131, labelX: 474, labelY: 112, width: 46 },
  { label: 'India', x: 516, y: 136, labelX: 536, labelY: 117, width: 54 },
  { label: 'Singapore', x: 568, y: 177, labelX: 594, labelY: 197, width: 78 },
];

export default function WorldDataMap(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 740 300"
      role="img"
      aria-label="World map highlighting data hosting regions in the USA, Saudi Arabia, UAE, India, and Singapore"
      className="h-auto w-full"
    >
      <defs>
        <radialGradient id="worldGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#a5b4fc" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0" />
        </radialGradient>
        <pattern id="dotPattern" width="5.5" height="5.5" patternUnits="userSpaceOnUse">
          <circle cx="2.75" cy="2.75" r="1.9" fill="#a5a6f6" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="740" height="300" fill="url(#worldGlow)" />

      <g>
        {continents.map((d, i) => (
          <path key={`glow-${i}`} d={d} fill="#8b8cf0" opacity="0.12" />
        ))}
        {continents.map((d, i) => (
          <path key={`dots-${i}`} d={d} fill="url(#dotPattern)" />
        ))}
      </g>

      {markers.map((m) => (
        <g key={m.label}>
          <circle cx={m.x} cy={m.y} r="7" fill="#6366f1" opacity="0.18" />
          <circle cx={m.x} cy={m.y} r="3" fill="#4f46e5" />
          <rect
            x={m.labelX - m.width / 2}
            y={m.labelY - 11}
            width={m.width}
            height="16"
            rx="4.5"
            fill="#ffffff"
            stroke="#e5e7eb"
            strokeWidth="0.8"
          />
          <text
            x={m.labelX}
            y={m.labelY + 1}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#1f2937"
          >
            {m.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
