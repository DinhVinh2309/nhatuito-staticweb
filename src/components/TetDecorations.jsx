/**
 * NHÀ TỤI TỚ — Pastel Vietnamese Tết Decorations
 * Flat-vector, zero black outlines, solid pastel harmony for Light & Dark modes.
 */

const PETALS = [
  { left: '4%', delay: '-1s', dur: '13s', size: 22, type: 'dao' },
  { left: '11%', delay: '-7s', dur: '16s', size: 20, type: 'mai' },
  { left: '19%', delay: '-3.5s', dur: '14.5s', size: 26, type: 'dao' },
  { left: '27%', delay: '-10s', dur: '17s', size: 22, type: 'mai' },
  { left: '35%', delay: '-2s', dur: '15s', size: 18, type: 'dao' },
  { left: '44%', delay: '-8.5s', dur: '13.5s', size: 24, type: 'mai' },
  { left: '53%', delay: '-5s', dur: '16.5s', size: 21, type: 'dao' },
  { left: '61%', delay: '-12s', dur: '14s', size: 28, type: 'mai' },
  { left: '69%', delay: '-4s', dur: '15.5s', size: 23, type: 'dao' },
  { left: '77%', delay: '-9.5s', dur: '17.5s', size: 20, type: 'mai' },
  { left: '85%', delay: '-1.8s', dur: '14.2s', size: 25, type: 'dao' },
  { left: '93%', delay: '-6.5s', dur: '15.8s', size: 22, type: 'mai' },
  { left: '15%', delay: '-13s', dur: '18s', size: 19, type: 'mai' },
  { left: '48%', delay: '-11s', dur: '16s', size: 24, type: 'dao' },
  { left: '73%', delay: '-14s', dur: '15s', size: 21, type: 'mai' },
  { left: '89%', delay: '-10.5s', dur: '17s', size: 19, type: 'dao' }
];

export function TetPetalsOverlay() {
  return (
    <div className="tet-petals-overlay" aria-hidden="true">
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="tet-petal-drop"
          style={{
            left: p.left,
            animationDuration: p.dur,
            animationDelay: p.delay
          }}
        >
          <svg
            className={idx % 2 === 0 ? 'tet-petal-spin' : 'tet-petal-spin-alt'}
            width={p.size}
            height={p.size}
            viewBox="0 0 28 28"
            fill="none"
          >
            {p.type === 'dao' ? (
              /* Fuller notched pastel Hoa Đào petal */
              <path
                d="M14 25 C6 20 3 12 6 6 C8 3 12 4 14 7 C16 4 20 3 22 6 C25 12 22 20 14 25 Z"
                fill="#F9B5BC"
              />
            ) : (
              /* Fuller rounded pastel Hoa Mai petal */
              <path
                d="M14 25 C7 21 4 14 6 8 C8 3 20 3 22 8 C24 14 21 21 14 25 Z"
                fill="#FBE082"
              />
            )}
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Cute 5-petal pastel blossom helper */
function Blossom({ cx, cy, r = 8, petalColor, centerColor }) {
  const offsets = [
    [0, -r * 0.72],
    [r * 0.68, -r * 0.22],
    [r * 0.42, r * 0.58],
    [-r * 0.42, r * 0.58],
    [-r * 0.68, -r * 0.22]
  ];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {offsets.map(([ox, oy], i) => (
        <circle key={i} cx={ox} cy={oy} r={r * 0.54} fill={petalColor} />
      ))}
      <circle cx="0" cy="0" r={r * 0.36} fill={centerColor} />
    </g>
  );
}

/** Graceful flat-vector corner blossom branch with properly anchored hanging firecracker / lantern */
export function TetCornerBranch({
  side = 'left',
  variant = 'dao',
  showFirecracker = false,
  className = ''
}) {
  const isDao = variant === 'dao';
  const petal = isDao ? '#F9B4BC' : '#FBE082';
  const petalSoft = isDao ? '#FCD5D9' : '#FCEBB0';
  const center = isDao ? '#F4D573' : '#EB887A';
  const flip = side === 'right';

  return (
    <svg
      className={`tet-corner-branch tet-corner-${side} ${className}`}
      viewBox="0 0 210 175"
      fill="none"
      aria-hidden="true"
    >
      <g transform={flip ? 'translate(210, 0) scale(-1, 1)' : undefined}>
        {/* Main delicate branch */}
        <path
          d="M-6 18 Q58 26 112 56 Q152 78 188 74"
          stroke="#9B7E74"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M44 28 Q70 58 84 96"
          stroke="#9B7E74"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M104 52 Q132 34 158 22"
          stroke="#9B7E74"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Soft spring leaves */}
        <ellipse cx="64" cy="24" rx="9" ry="4.5" transform="rotate(-18 64 24)" fill="#A8D8C2" />
        <ellipse cx="136" cy="40" rx="8" ry="4" transform="rotate(-32 136 40)" fill="#B9E3D3" />
        <ellipse cx="164" cy="70" rx="8.5" ry="4" transform="rotate(14 164 70)" fill="#A8D8C2" />
        <ellipse cx="74" cy="74" rx="7.5" ry="3.8" transform="rotate(36 74 74)" fill="#B9E3D3" />

        {/* Hanging Firecracker or Lantern: OUTER <g> pins attachment point on branch, INNER <g> sways! */}
        {showFirecracker ? (
          <g transform="translate(88, 44)">
            <g className="lantern-sway">
              <line x1="0" y1="0" x2="0" y2="14" stroke="#E5B95C" strokeWidth="1.8" />
              <rect x="-11" y="13" width="22" height="10" rx="4" fill="#EC7D7A" />
              <rect x="-9" y="15" width="18" height="6" rx="2" fill="#FBE082" opacity="0.45" />
              {[26, 36, 46, 56, 66].map((fy, idx) => (
                <g key={fy}>
                  <rect
                    x={idx % 2 === 0 ? -10 : 1}
                    y={fy}
                    width="9"
                    height="5"
                    rx="2"
                    transform={`rotate(${idx % 2 === 0 ? -24 : 24} ${idx % 2 === 0 ? -5 : 5} ${fy + 2})`}
                    fill="#EC7D7A"
                  />
                  <rect
                    x={idx % 2 === 0 ? -1 : -10}
                    y={fy + 2}
                    width="8"
                    height="4.5"
                    rx="2"
                    transform={`rotate(${idx % 2 === 0 ? 22 : -22} ${idx % 2 === 0 ? 3 : -6} ${fy + 4})`}
                    fill="#F6A6A4"
                  />
                </g>
              ))}
              <line x1="0" y1="23" x2="0" y2="76" stroke="#E5B95C" strokeWidth="1.6" />
              <circle cx="0" cy="78" r="3" fill="#FBE082" />
              <line x1="-2" y1="81" x2="-4" y2="91" stroke="#EC7D7A" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="0" y1="81" x2="0" y2="92" stroke="#EC7D7A" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="2" y1="81" x2="4" y2="91" stroke="#EC7D7A" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g transform="translate(114, 57)">
            <g className="lantern-sway-alt">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#E5B95C" strokeWidth="1.6" />
              <rect x="-7" y="11" width="14" height="4" rx="2" fill="#F2C557" />
              <ellipse cx="0" cy="25" rx="13" ry="12" fill="#EC7D7A" />
              <ellipse cx="0" cy="25" rx="6" ry="12" fill="#F49A97" opacity="0.65" />
              <rect x="-6" y="35" width="12" height="3.5" rx="1.5" fill="#F2C557" />
              <line x1="0" y1="38.5" x2="0" y2="49" stroke="#F2C557" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* 5-Petal Pastel Blossoms & Buds */}
        <Blossom cx={34} cy={28} r={11} petalColor={petal} centerColor={center} />
        <Blossom cx={82} cy={46} r={12.5} petalColor={petal} centerColor={center} />
        <Blossom cx={146} cy={28} r={9.5} petalColor={petalSoft} centerColor={center} />
        <Blossom cx={178} cy={72} r={10.5} petalColor={petal} centerColor={center} />
        <Blossom cx={78} cy={92} r={8.5} petalColor={petalSoft} centerColor={center} />
        <circle cx={126} cy={66} r="4.5" fill={petal} />
        <circle cx={162} cy={48} r="4" fill={petalSoft} />
        <circle cx={56} cy={58} r="4.2" fill={petal} />
      </g>
    </svg>
  );
}
