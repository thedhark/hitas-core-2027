import React, { useEffect, useState } from 'react';

const TOTAL_FRAMES = 44;
const FRAME_MS = 55; // ~18fps stepped motion-graphics cadence (~2.42s loop)

const NEON_PALETTE = [
  '#FF2A9D', // Hot Pink / Magenta
  '#FF4D00', // Electric Orange-Red
  '#FFB800', // Amber Gold
  '#76FF03', // Acid Lime
  '#00E5FF', // Electric Cyan
  '#002BFF', // Cobalt Blue
  '#7B2CBF', // Vivid Violet
  '#FF0033', // Crimson
];

const Checkerboard = ({ cols = 4, rows = 3, color = '#FFFFFF' }) => {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2 === 0) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={(c * 100) / cols}
            y={(r * 100) / rows}
            width={100 / cols + 0.5}
            height={100 / rows + 0.5}
            fill={color}
          />
        );
      }
    }
  }
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
      {cells}
    </svg>
  );
};

const BoldLetter = ({ char, color = '#FFFFFF', rotate = 0, size = 96 }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <text
      x="50"
      y="83"
      textAnchor="middle"
      fill={color}
      fontSize={size}
      fontWeight="900"
      fontFamily="Inter, system-ui, sans-serif"
      transform={rotate ? `rotate(${rotate} 50 50)` : undefined}
    >
      {char}
    </text>
  </svg>
);

const renderTileGlyph = (row, col, color = '#FFFFFF') => {
  const idx = row * 8 + col;

  switch (idx) {
    // ROW 0: [arch] [R] [E] [A] [D] [Y] [☆] [*]
    case 0: // Cropped bold curved white form
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M-10,10 C35,5 65,45 55,105 L20,105 C28,60 15,35 -10,35 Z" fill={color} />
        </svg>
      );
    case 1:
      return <BoldLetter char="R" color={color} />;
    case 2:
      return <BoldLetter char="E" color={color} />;
    case 3:
      return <BoldLetter char="A" color={color} />;
    case 4:
      return <BoldLetter char="D" color={color} />;
    case 5:
      return <BoldLetter char="Y" color={color} />;
    case 6: // Thick-stroked 5-point star outline
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case 7: // Thin multi-ray wireframe asterisk / prongs
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="2.4" strokeLinecap="square">
            <line x1="-10" y1="15" x2="110" y2="85" />
            <line x1="-10" y1="85" x2="110" y2="15" />
            <line x1="50" y1="-10" x2="50" y2="110" />
            <line x1="-10" y1="48" x2="110" y2="52" />
          </g>
        </svg>
      );

    // ROW 1: [///] [checker] [T] [O] [◇] [)(] [回] [X]
    case 8: // Bold 45deg diagonal stripes
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="13" strokeLinecap="square">
            <line x1="-20" y1="45" x2="45" y2="-20" />
            <line x1="-20" y1="85" x2="85" y2="-20" />
            <line x1="-10" y1="115" x2="115" y2="-10" />
            <line x1="30" y1="115" x2="115" y2="30" />
            <line x1="70" y1="115" x2="115" y2="70" />
          </g>
        </svg>
      );
    case 9: // 4x3 B&W checkerboard
      return <Checkerboard cols={4} rows={3} color={color} />;
    case 10:
      return <BoldLetter char="T" color={color} />;
    case 11:
      return <BoldLetter char="O" color={color} />;
    case 12: // Tilted thick-stroked hollow square
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect
            x="16"
            y="16"
            width="68"
            height="68"
            fill="none"
            stroke={color}
            strokeWidth="15"
            transform="rotate(18 50 50)"
          />
        </svg>
      );
    case 13: // Intersecting crescent/ring arcs )(
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="14" cy="50" r="36" fill="none" stroke={color} strokeWidth="13" />
          <circle cx="86" cy="50" r="36" fill="none" stroke={color} strokeWidth="13" />
        </svg>
      );
    case 14: // Concentric hollow squares
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="12" y="12" width="76" height="76" fill="none" stroke={color} strokeWidth="9" />
          <rect x="33" y="33" width="34" height="34" fill="none" stroke={color} strokeWidth="9" />
        </svg>
      );
    case 15: // Thin corner-to-corner X
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="4" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );

    // ROW 2: [X] [M] [A] [K] [E] [X] [clover] [crescent]
    case 16: // Thin corner-to-corner X
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="4" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );
    case 17:
      return <BoldLetter char="M" color={color} size={90} />;
    case 18:
      return <BoldLetter char="A" color={color} />;
    case 19:
      return <BoldLetter char="K" color={color} />;
    case 20:
      return <BoldLetter char="E" color={color} />;
    case 21: // Bold X
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="18" strokeLinecap="square">
            <line x1="10" y1="10" x2="90" y2="90" />
            <line x1="90" y1="10" x2="10" y2="90" />
          </g>
        </svg>
      );
    case 22: // 4-petal overlapping outlined circles
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="36" cy="34" r="24" fill="none" stroke={color} strokeWidth="8" />
          <circle cx="68" cy="36" r="24" fill="none" stroke={color} strokeWidth="8" />
          <circle cx="34" cy="68" r="24" fill="none" stroke={color} strokeWidth="8" />
          <circle cx="66" cy="66" r="24" fill="none" stroke={color} strokeWidth="8" />
        </svg>
      );
    case 23: // Bold white crescent ) arc
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M12,10 A42,42 0 1,1 12,90 A28,28 0 1,0 12,10 Z" fill={color} />
        </svg>
      );

    // ROW 3: [☆] [⬠] [M] [A] [R] [K] [X] [checker]
    case 24: // Thick-stroked 5-point star outline
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case 25: // Thick-stroked pentagon outline
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,12 88,40 74,85 26,85 12,40"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case 26:
      return <BoldLetter char="M" color={color} size={90} />;
    case 27:
      return <BoldLetter char="A" color={color} />;
    case 28:
      return <BoldLetter char="R" color={color} />;
    case 29:
      return <BoldLetter char="K" color={color} />;
    case 30: // Thin intersecting diagonal X hairlines
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="3" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );
    case 31: // 3x3 B&W checkerboard
      return <Checkerboard cols={3} rows={3} color={color} />;

    // ROW 4: [◇] [X] [☆] [faint ⬠] [checker] [X] [☆] [arch]
    case 32: // Tilted thick-stroked hollow square
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect
            x="17"
            y="17"
            width="66"
            height="66"
            fill="none"
            stroke={color}
            strokeWidth="14"
            transform="rotate(-22 50 50)"
          />
        </svg>
      );
    case 33: // Cropped bold X
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="22" strokeLinecap="square">
            <line x1="0" y1="15" x2="100" y2="105" />
            <line x1="100" y1="15" x2="0" y2="105" />
          </g>
        </svg>
      );
    case 34: // Oversized cropped 5-point star outline
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,8 63,38 96,42 72,64 79,98 50,80 21,98 28,64 4,42 37,38"
            fill="none"
            stroke={color}
            strokeWidth="10"
          />
        </svg>
      );
    case 35: // Faint low-contrast pentagon outline
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,14 88,42 74,88 26,88 12,42"
            fill="none"
            stroke={color === '#FFFFFF' ? '#2A2A2A' : color}
            strokeWidth="8"
          />
        </svg>
      );
    case 36: // 4x3 B&W checkerboard
      return <Checkerboard cols={4} rows={3} color={color} />;
    case 37: // Cropped bold X
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <text
            x="50"
            y="98"
            textAnchor="middle"
            fill={color}
            fontSize="120"
            fontWeight="900"
            fontFamily="Inter, system-ui, sans-serif"
          >
            X
          </text>
        </svg>
      );
    case 38: // Thick-stroked 5-point star outline
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case 39: // Cropped solid white silhouette
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M10,100 C10,45 35,12 72,12 C95,12 105,35 105,100 Z" fill={color} />
        </svg>
      );
  }
};

const renderHitasCoreGlyph = (row, col, color = '#FFFFFF') => {
  const idx = row * 8 + col;

  switch (idx) {
    // ROW 0: [arch] [☆] [*] [checker] [◇] [回] [)(] [☆]
    case 0:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M-10,10 C35,5 65,45 55,105 L20,105 C28,60 15,35 -10,35 Z" fill={color} />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="none" stroke={color} strokeWidth="8" strokeLinejoin="miter" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="2.4" strokeLinecap="square">
            <line x1="-10" y1="15" x2="110" y2="85" />
            <line x1="-10" y1="85" x2="110" y2="15" />
            <line x1="50" y1="-10" x2="50" y2="110" />
            <line x1="-10" y1="48" x2="110" y2="52" />
          </g>
        </svg>
      );
    case 3:
      return <Checkerboard cols={4} rows={3} color={color} />;
    case 4:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="16" y="16" width="68" height="68" fill="none" stroke={color} strokeWidth="15" transform="rotate(18 50 50)" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="12" y="12" width="76" height="76" fill="none" stroke={color} strokeWidth="9" />
          <rect x="33" y="33" width="34" height="34" fill="none" stroke={color} strokeWidth="9" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="14" cy="50" r="36" fill="none" stroke={color} strokeWidth="13" />
          <circle cx="86" cy="50" r="36" fill="none" stroke={color} strokeWidth="13" />
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="none" stroke={color} strokeWidth="8" strokeLinejoin="miter" />
        </svg>
      );

    // ROW 1: [///] [H] [I] [T] [A] [S] [☆] [X]
    case 8:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="13" strokeLinecap="square">
            <line x1="-20" y1="45" x2="45" y2="-20" />
            <line x1="-20" y1="85" x2="85" y2="-20" />
            <line x1="-10" y1="115" x2="115" y2="-10" />
            <line x1="30" y1="115" x2="115" y2="30" />
            <line x1="70" y1="115" x2="115" y2="70" />
          </g>
        </svg>
      );
    case 9:
      return <BoldLetter char="H" color={color} />;
    case 10:
      return <BoldLetter char="I" color={color} />;
    case 11:
      return <BoldLetter char="T" color={color} />;
    case 12:
      return <BoldLetter char="A" color={color} />;
    case 13:
      return <BoldLetter char="S" color={color} />;
    case 14:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="none" stroke={color} strokeWidth="8" strokeLinejoin="miter" />
        </svg>
      );
    case 15:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="4" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );

    // ROW 2: [X] [☆] [C] [O] [R] [E] [checker] [crescent]
    case 16:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="4" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );
    case 17:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="none" stroke={color} strokeWidth="8" strokeLinejoin="miter" />
        </svg>
      );
    case 18:
      return <BoldLetter char="C" color={color} />;
    case 19:
      return <BoldLetter char="O" color={color} />;
    case 20:
      return <BoldLetter char="R" color={color} />;
    case 21:
      return <BoldLetter char="E" color={color} />;
    case 22:
      return <Checkerboard cols={3} rows={3} color={color} />;
    case 23:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M12,10 A42,42 0 1,1 12,90 A28,28 0 1,0 12,10 Z" fill={color} />
        </svg>
      );

    // ROW 3: [clover] [⬠] [X] [☆] [X] [◇] [X] [///]
    case 24:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="36" cy="34" r="24" fill="none" stroke={color} strokeWidth="8" />
          <circle cx="68" cy="36" r="24" fill="none" stroke={color} strokeWidth="8" />
          <circle cx="34" cy="68" r="24" fill="none" stroke={color} strokeWidth="8" />
          <circle cx="66" cy="66" r="24" fill="none" stroke={color} strokeWidth="8" />
        </svg>
      );
    case 25:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,12 88,40 74,85 26,85 12,40" fill="none" stroke={color} strokeWidth="10" strokeLinejoin="miter" />
        </svg>
      );
    case 26:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="18" strokeLinecap="square">
            <line x1="10" y1="10" x2="90" y2="90" />
            <line x1="90" y1="10" x2="10" y2="90" />
          </g>
        </svg>
      );
    case 27:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="none" stroke={color} strokeWidth="8" strokeLinejoin="miter" />
        </svg>
      );
    case 28:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="3" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );
    case 29:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="17" y="17" width="66" height="66" fill="none" stroke={color} strokeWidth="14" transform="rotate(-22 50 50)" />
        </svg>
      );
    case 30:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="3" strokeLinecap="square">
            <line x1="-5" y1="-5" x2="105" y2="105" />
            <line x1="105" y1="-5" x2="-5" y2="105" />
          </g>
        </svg>
      );
    case 31:
      return <Checkerboard cols={3} rows={3} color={color} />;

    // ROW 4: [◇] [X] [☆] [faint ⬠] [checker] [X] [☆] [arch]
    case 32:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="17" y="17" width="66" height="66" fill="none" stroke={color} strokeWidth="14" transform="rotate(-22 50 50)" />
        </svg>
      );
    case 33:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g stroke={color} strokeWidth="22" strokeLinecap="square">
            <line x1="0" y1="15" x2="100" y2="105" />
            <line x1="100" y1="15" x2="0" y2="105" />
          </g>
        </svg>
      );
    case 34:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,8 63,38 96,42 72,64 79,98 50,80 21,98 28,64 4,42 37,38" fill="none" stroke={color} strokeWidth="10" />
        </svg>
      );
    case 35:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,14 88,42 74,88 26,88 12,42" fill="none" stroke={color === '#FFFFFF' ? '#2A2A2A' : color} strokeWidth="8" />
        </svg>
      );
    case 36:
      return <Checkerboard cols={4} rows={3} color={color} />;
    case 37:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <text x="50" y="98" textAnchor="middle" fill={color} fontSize="120" fontWeight="900" fontFamily="Inter, system-ui, sans-serif">
            X
          </text>
        </svg>
      );
    case 38:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,10 61,36 90,38 68,57 75,86 50,70 25,86 32,57 10,38 39,36" fill="none" stroke={color} strokeWidth="8" strokeLinejoin="miter" />
        </svg>
      );
    case 39:
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M10,100 C10,45 35,12 72,12 C95,12 105,35 105,100 Z" fill={color} />
        </svg>
      );
  }
};

export function KineticMatrixCanvas({ className = '', variant = 'ready-to-make-mark' }) {
  const [frame, setFrame] = useState(0);
  const [impacts, setImpacts] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((prev) => {
        const next = (prev + 1) % TOTAL_FRAMES;
        // Auto-fire impact shots on key X / prong frames during the cascade
        const autoHits = {
          6: { row: 0, col: 2, color: '#00E5FF' },
          15: { row: 2, col: 3, color: '#76FF03' },
          19: { row: 2, col: 5, color: '#FF2A9D' },
          27: { row: 3, col: 5, color: '#FF4D00' },
        };
        const hit = autoHits[next];
        if (hit) {
          const id = Date.now() + Math.random();
          setImpacts((curr) => [...curr.slice(-4), { id, ...hit, age: 0 }]);
        }
        setImpacts((curr) =>
          curr
            .map((imp) => ({ ...imp, age: imp.age + 1 }))
            .filter((imp) => imp.age < 6)
        );
        return next;
      });
    }, FRAME_MS);
    return () => clearInterval(timer);
  }, []);

  const triggerImpactShot = (row, col) => {
    const idx = row * 8 + col;
    const color = NEON_PALETTE[(idx + frame) % NEON_PALETTE.length];
    const id = Date.now() + Math.random();
    setImpacts((curr) => [...curr.slice(-5), { id, row, col, color, age: 0 }]);
  };

  // Compute each tile's stepped state for the current discrete frame
  const getTileState = (row, col) => {
    const idx = row * 8 + col;
    // Diagonal top-left -> bottom-right wave + subtle late-settling offsets on (3,4)-(3,6)
    const lateOffset = row === 3 && col >= 4 && col <= 6 ? 6 : 0;
    const startFrame = Math.round(2 + row * 2.3 + col * 1.9 + lateOffset);
    const settleFrame = startFrame + 6;

    if (frame < startFrame) {
      return { mode: 'empty' };
    }
    if (frame >= settleFrame) {
      return { mode: 'settled' };
    }

    const step = frame - startFrame;
    const neonA = NEON_PALETTE[(idx * 3 + step) % NEON_PALETTE.length];
    const neonB = NEON_PALETTE[(idx * 5 + 2) % NEON_PALETTE.length];

    // Stepped transient states: solid white block flash -> neon block/glyph -> settle
    if (step === 0) {
      return idx % 3 === 0 ? { mode: 'solid', color: '#FFFFFF' } : { mode: 'solid', color: neonA };
    }
    if (step === 1 || step === 2) {
      return { mode: 'glyph', color: neonA, bg: idx % 4 === 1 ? '#000000' : neonB + '22' };
    }
    if (step === 3) {
      return idx % 2 === 0 ? { mode: 'solid', color: '#FFFFFF' } : { mode: 'glyph', color: neonB };
    }
    return { mode: 'glyph', color: neonA };
  };

  // Mid-cascade multi-cell macro overlays (frames 9..23)
  const showMacroAmberG = frame >= 11 && frame <= 22;
  const showMacroLimeChecker = frame >= 13 && frame <= 23;
  const showMacroCobaltArc = frame >= 9 && frame <= 19;

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#000000] ${className}`}>
        {/* Multi-cell stepped macro overlays (under gridlines, behind settled cells) */}
        {showMacroCobaltArc && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 left-[37.5%] top-0 w-[37.5%] h-[40%] overflow-hidden"
          >
            <svg viewBox="0 0 300 200" className="w-full h-full">
              <circle cx="150" cy="100" r="95" fill="none" stroke="#002BFF" strokeWidth="36" />
              <rect x="0" y="0" width="120" height="100" fill="#FFFFFF" />
            </svg>
          </div>
        )}

        {showMacroAmberG && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 left-0 top-[40%] w-[50%] h-[60%] overflow-hidden"
          >
            <svg viewBox="0 0 400 300" className="w-full h-full">
              <circle cx="120" cy="190" r="130" fill="none" stroke="#FF4D00" strokeWidth="34" />
              <text
                x="210"
                y="265"
                textAnchor="middle"
                fill="#FFB800"
                fontSize="310"
                fontWeight="900"
                fontFamily="Inter, system-ui, sans-serif"
              >
                G
              </text>
              <rect x="260" y="130" width="90" height="45" fill="#7B2CBF" />
            </svg>
          </div>
        )}

        {showMacroLimeChecker && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 left-[25%] top-[40%] w-[37.5%] h-[60%] overflow-hidden opacity-90"
          >
            <Checkerboard cols={4} rows={4} color="#76FF03" />
          </div>
        )}

        {/* 8 x 5 Brutalist Grid with 1px #3A3A3A dividers */}
        <div className="relative z-20 w-full h-full grid grid-cols-8 grid-rows-5 gap-[1px] bg-[#3A3A3A]">
          {Array.from({ length: 40 }).map((_, idx) => {
            const row = Math.floor(idx / 8);
            const col = idx % 8;
            const state = getTileState(row, col);
            const isTransparentForMacro =
              state.mode === 'empty' &&
              ((showMacroCobaltArc && row <= 1 && col >= 3 && col <= 5) ||
                (showMacroAmberG && row >= 2 && col <= 3) ||
                (showMacroLimeChecker && row >= 2 && col >= 2 && col <= 4));

            // Check if this tile is hit by or adjacent to an active impact shot
            let activeImpact = null;
            let impactDist = 99;
            for (const imp of impacts) {
              const d = Math.abs(imp.row - row) + Math.abs(imp.col - col);
              if (d <= 2 && d < impactDist) {
                impactDist = d;
                activeImpact = imp;
              }
            }

            const isGlitching = activeImpact && activeImpact.age < 5;
            const glitchShift = isGlitching
              ? ((activeImpact.age + idx) % 2 === 0 ? 1 : -1) * (impactDist === 0 ? 7 : 4)
              : 0;
            const glitchBg =
              isGlitching && impactDist === 0 && activeImpact.age === 0
                ? '#FFFFFF'
                : isGlitching && impactDist === 1 && activeImpact.age === 1
                ? activeImpact.color
                : null;
            const glitchGlyphColor =
              isGlitching && impactDist === 0 && activeImpact.age === 0
                ? '#000000'
                : isGlitching
                ? activeImpact.color
                : null;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => triggerImpactShot(row, col)}
                aria-label={`Matrix tile ${row + 1}-${col + 1}`}
                className="relative w-full h-full overflow-hidden focus:outline-none cursor-pointer"
                style={{
                  backgroundColor: glitchBg
                    ? glitchBg
                    : isTransparentForMacro
                    ? 'transparent'
                    : state.mode === 'solid'
                    ? state.color
                    : state.bg || '#000000',
                  transform: glitchShift ? `translateX(${glitchShift}px)` : undefined,
                }}
              >
                {state.mode === 'glyph' &&
                  (variant === 'hitas-core'
                    ? renderHitasCoreGlyph(row, col, glitchGlyphColor || state.color)
                    : renderTileGlyph(row, col, glitchGlyphColor || state.color))}
                {state.mode === 'settled' &&
                  (variant === 'hitas-core'
                    ? renderHitasCoreGlyph(row, col, glitchGlyphColor || '#FFFFFF')
                    : renderTileGlyph(row, col, glitchGlyphColor || '#FFFFFF'))}
              </button>
            );
          })}
        </div>

        {/* Stepped Lightning Prongs & Impact-Shot Glitch Overlay */}
        {impacts.length > 0 && (
          <svg
            aria-hidden="true"
            viewBox="0 0 800 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-30 w-full h-full"
          >
            {impacts.map((imp) => {
              const cx = imp.col * 100 + 50;
              const cy = imp.row * 100 + 50;
              const spread = 60 + imp.age * 38;
              const jitter = (imp.age % 2 === 0 ? 1 : -1) * 14;
              const strokeW = Math.max(1.5, 5 - imp.age * 0.8);
              const secondaryColor =
                imp.age % 2 === 0 ? '#FFFFFF' : imp.color;

              return (
                <g key={imp.id}>
                  {/* X-shaped impact prongs */}
                  <line
                    x1={cx - spread}
                    y1={cy - spread * 0.85}
                    x2={cx + spread}
                    y2={cy + spread * 0.85}
                    stroke={secondaryColor}
                    strokeWidth={strokeW}
                  />
                  <line
                    x1={cx + spread}
                    y1={cy - spread * 0.85}
                    x2={cx - spread}
                    y2={cy + spread * 0.85}
                    stroke={imp.color}
                    strokeWidth={strokeW}
                  />
                  {/* Jagged lightning bolts branching from impact center */}
                  <polyline
                    points={`${cx},${cy} ${cx + jitter},${cy - spread * 0.45} ${cx - jitter * 1.3},${cy - spread * 0.9} ${cx + jitter * 0.8},${cy - spread * 1.25}`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={strokeW * 0.9}
                  />
                  <polyline
                    points={`${cx},${cy} ${cx - jitter},${cy + spread * 0.4} ${cx + jitter * 1.4},${cy + spread * 0.85} ${cx - jitter * 0.6},${cy + spread * 1.2}`}
                    fill="none"
                    stroke={imp.color}
                    strokeWidth={strokeW * 0.9}
                  />
                  <polyline
                    points={`${cx},${cy} ${cx + spread * 0.55},${cy + jitter} ${cx + spread * 1.05},${cy - jitter} ${cx + spread * 1.45},${cy + jitter * 0.5}`}
                    fill="none"
                    stroke={secondaryColor}
                    strokeWidth={strokeW * 0.85}
                  />
                  <polyline
                    points={`${cx},${cy} ${cx - spread * 0.55},${cy - jitter} ${cx - spread * 1.05},${cy + jitter} ${cx - spread * 1.45},${cy - jitter * 0.5}`}
                    fill="none"
                    stroke={imp.color}
                    strokeWidth={strokeW * 0.85}
                  />
                  {/* Horizontal glitch slice bar */}
                  {imp.age < 3 && (
                    <rect
                      x={Math.max(0, cx - spread * 1.3)}
                      y={cy + jitter - 4}
                      width={spread * 2.6}
                      height={5}
                      fill={imp.age === 0 ? '#FFFFFF' : imp.color}
                      opacity={0.85}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>
  );
}

export default function KineticMatrixLayout() {
  return (
    <section className="relative w-full py-16 px-4 md:px-12 flex flex-col justify-center items-center bg-white overflow-hidden">
      <div className="relative w-full max-w-[1300px] aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-[#000000] shadow-2xl shadow-slate-200/80 border border-slate-200/80">
        <KineticMatrixCanvas />
      </div>
    </section>
  );
}

const SINGLE_ROW_GLYPHS = [
  'STAR',
  'R', 'E', 'A', 'D', 'Y',
  'CHECKER',
  'T', 'O',
  'STAR',
  'M', 'A', 'K', 'E',
  'CHECKER',
  'Y', 'O', 'U', 'R',
  'STAR',
  'M', 'A', 'R', 'K',
  '?',
  'STAR',
];

const renderSingleRowGlyph = (col, color = '#FFFFFF') => {
  const token = SINGLE_ROW_GLYPHS[col];
  if (token === 'CHECKER') {
    return <Checkerboard cols={3} rows={3} color={color} />;
  }
  if (token === 'STAR') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <polygon
          points="50,14 60,38 86,40 66,57 72,82 50,68 28,82 34,57 14,40 40,38"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinejoin="miter"
        />
      </svg>
    );
  }
  return <BoldLetter char={token} color={color} size={token === 'M' ? 86 : 92} />;
};

export function KineticMarkStrip({ className = '', onClick }) {
  const [frame, setFrame] = useState(0);
  const [impacts, setImpacts] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((prev) => {
        const next = (prev + 1) % TOTAL_FRAMES;
        const autoHits = {
          4: { col: 3, color: '#00E5FF' },
          12: { col: 11, color: '#76FF03' },
          20: { col: 17, color: '#FF2A9D' },
          28: { col: 24, color: '#FF4D00' },
        };
        const hit = autoHits[next];
        if (hit) {
          const id = Date.now() + Math.random();
          setImpacts((curr) => [...curr.slice(-3), { id, ...hit, age: 0 }]);
        }
        setImpacts((curr) =>
          curr
            .map((imp) => ({ ...imp, age: imp.age + 1 }))
            .filter((imp) => imp.age < 6)
        );
        return next;
      });
    }, FRAME_MS);
    return () => clearInterval(timer);
  }, []);

  const getTileState = (col) => {
    const startFrame = Math.round(1 + col * 0.85);
    const settleFrame = startFrame + 6;
    if (frame < startFrame) return { mode: 'empty' };
    if (frame >= settleFrame) return { mode: 'settled' };

    const step = frame - startFrame;
    const neonA = NEON_PALETTE[(col * 3 + step) % NEON_PALETTE.length];
    const neonB = NEON_PALETTE[(col * 5 + 2) % NEON_PALETTE.length];

    if (step === 0) {
      return col % 3 === 0 ? { mode: 'solid', color: '#FFFFFF' } : { mode: 'solid', color: neonA };
    }
    if (step === 1 || step === 2) {
      return { mode: 'glyph', color: neonA, bg: col % 4 === 1 ? '#000000' : neonB + '22' };
    }
    if (step === 3) {
      return col % 2 === 0 ? { mode: 'solid', color: '#FFFFFF' } : { mode: 'glyph', color: neonB };
    }
    return { mode: 'glyph', color: neonA };
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Ready to make your mark? Go to Careers page"
      className={`relative block w-full h-full overflow-hidden bg-[#000000] cursor-pointer focus:outline-none ${className}`}
    >
      <div
        className="relative z-20 w-full h-full grid grid-rows-1 gap-[1px] bg-[#3A3A3A]"
        style={{ gridTemplateColumns: `repeat(${SINGLE_ROW_GLYPHS.length}, minmax(0, 1fr))` }}
      >
        {SINGLE_ROW_GLYPHS.map((_, col) => {
          const state = getTileState(col);
          let activeImpact = null;
          let impactDist = 99;
          for (const imp of impacts) {
            const d = Math.abs(imp.col - col);
            if (d <= 2 && d < impactDist) {
              impactDist = d;
              activeImpact = imp;
            }
          }

          const isGlitching = activeImpact && activeImpact.age < 5;
          const glitchShift = isGlitching
            ? ((activeImpact.age + col) % 2 === 0 ? 1 : -1) * (impactDist === 0 ? 6 : 3)
            : 0;
          const glitchBg =
            isGlitching && impactDist === 0 && activeImpact.age === 0
              ? '#FFFFFF'
              : isGlitching && impactDist === 1 && activeImpact.age === 1
              ? activeImpact.color
              : null;
          const glitchGlyphColor =
            isGlitching && impactDist === 0 && activeImpact.age === 0
              ? '#000000'
              : isGlitching
              ? activeImpact.color
              : null;

          return (
            <div
              key={col}
              className="relative w-full h-full overflow-hidden"
              style={{
                backgroundColor: glitchBg
                  ? glitchBg
                  : state.mode === 'solid'
                  ? state.color
                  : state.bg || '#000000',
                transform: glitchShift ? `translateX(${glitchShift}px)` : undefined,
              }}
            >
              {state.mode === 'glyph' && renderSingleRowGlyph(col, glitchGlyphColor || state.color)}
              {state.mode === 'settled' && renderSingleRowGlyph(col, glitchGlyphColor || '#FFFFFF')}
            </div>
          );
        })}
      </div>

      {impacts.length > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${SINGLE_ROW_GLYPHS.length * 100} 100`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-30 w-full h-full"
        >
          {impacts.map((imp) => {
            const cx = imp.col * 100 + 50;
            const cy = 50;
            const spread = 60 + imp.age * 38;
            const jitter = (imp.age % 2 === 0 ? 1 : -1) * 14;
            const strokeW = Math.max(1.5, 5 - imp.age * 0.8);
            const secondaryColor = imp.age % 2 === 0 ? '#FFFFFF' : imp.color;
            return (
              <g key={imp.id}>
                <line
                  x1={cx - spread}
                  y1={cy - spread * 0.85}
                  x2={cx + spread}
                  y2={cy + spread * 0.85}
                  stroke={secondaryColor}
                  strokeWidth={strokeW}
                />
                <line
                  x1={cx + spread}
                  y1={cy - spread * 0.85}
                  x2={cx - spread}
                  y2={cy + spread * 0.85}
                  stroke={imp.color}
                  strokeWidth={strokeW}
                />
                <polyline
                  points={`${cx},${cy} ${cx + spread * 0.55},${cy + jitter} ${cx + spread * 1.05},${cy - jitter} ${cx + spread * 1.45},${cy + jitter * 0.5}`}
                  fill="none"
                  stroke={secondaryColor}
                  strokeWidth={strokeW * 0.85}
                />
                <polyline
                  points={`${cx},${cy} ${cx - spread * 0.55},${cy - jitter} ${cx - spread * 1.05},${cy + jitter} ${cx - spread * 1.45},${cy - jitter * 0.5}`}
                  fill="none"
                  stroke={imp.color}
                  strokeWidth={strokeW * 0.85}
                />
                {imp.age < 3 && (
                  <rect
                    x={Math.max(0, cx - spread * 1.3)}
                    y={cy + jitter - 4}
                    width={spread * 2.6}
                    height={5}
                    fill={imp.age === 0 ? '#FFFFFF' : imp.color}
                    opacity={0.85}
                  />
                )}
              </g>
            );
          })}
        </svg>
      )}
    </button>
  );
}
