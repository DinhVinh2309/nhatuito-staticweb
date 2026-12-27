import { SITE_INFO } from '../data/siteData';
import { TetCornerBranch } from './TetDecorations';

/** Large Flat-vector pastel firework burst for Dark / Twilight Giao Thừa mode */
function PastelFirework({ x, y, scale = 1, colorMain, colorAlt, className }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className={className}>
        {rays.map((angle, idx) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <line
              x1="0"
              y1="-14"
              x2="0"
              y2={idx % 2 === 0 ? '-48' : '-34'}
              stroke={idx % 2 === 0 ? colorMain : colorAlt}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle
              cx="0"
              cy={idx % 2 === 0 ? '-55' : '-41'}
              r={idx % 2 === 0 ? '3' : '2.3'}
              fill={idx % 2 === 0 ? colorAlt : colorMain}
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#FFF7DA" />
      </g>
    </g>
  );
}

/** Cute pastel blooming blossom cluster for spring trees */
function TreeBlossoms({ points, color, alt }) {
  return (
    <g>
      {points.map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r={i % 2 === 0 ? 3.2 : 2.5} fill={i % 2 === 0 ? color : alt} />
      ))}
    </g>
  );
}

export default function NeighborhoodHero({ isDark = false }) {
  const scrollToAbout = () => {
    document.getElementById('gioi-thieu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const c = isDark
    ? {
        cloud: '#3B3459',
        cloudOp1: 0.72,
        cloudOp2: 0.58,
        silhouette: '#312A4A',
        house1Wall: '#B57B74',
        house2Wall: '#9A8E9E',
        house3Wall: '#C7BFD4',
        house4Wall: '#A6726D',
        roofDark: '#36324B',
        sidewalk: '#47405C',
        curb: '#3A344D',
        road: '#363248',
        lawnTop: '#567B72',
        lawnBot: '#466962',
        headlightOp: 0.85,
        lampRadius: 38
      }
    : {
        cloud: '#FFFFFF',
        cloudOp1: 0.85,
        cloudOp2: 0.72,
        silhouette: '#E5E8F2',
        house1Wall: '#E6A192',
        house2Wall: '#F2D9A2',
        house3Wall: '#C9E4D8',
        house4Wall: '#D9968E',
        roofDark: '#5D5A6E',
        sidewalk: '#EFE7DF',
        curb: '#DCD3CB',
        road: '#C7D0DA',
        lawnTop: '#CBE8DA',
        lawnBot: '#B8DEC9',
        headlightOp: 0.68,
        lampRadius: 26
      };

  return (
    <section className="neighborhood-hero" aria-label="Khu phố mùa xuân và lễ hội Tết Nhà Tụi Tớ">
      {/* FULL-HERO UPPER SKY LAYER: High Clouds, Moon, Stars & BIG Fireworks (can sit softly behind text!) */}
      <div className="hero-sky-backdrop" aria-hidden="true">
        <svg
          className="hero-sky-svg"
          viewBox="0 0 1440 340"
          preserveAspectRatio="xMidYMin slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* High Drifting Pastel Clouds across the entire upper sky */}
          <g transform="translate(0, 32)">
            <g className="cloud-drift-1" fill={c.cloud} opacity={c.cloudOp1}>
              <ellipse cx="0" cy="22" rx="62" ry="19" />
              <ellipse cx="40" cy="13" rx="44" ry="19" />
              <ellipse cx="-34" cy="24" rx="34" ry="14" />
            </g>
          </g>
          <g transform="translate(0, 96)">
            <g className="cloud-drift-2" fill={c.cloud} opacity={c.cloudOp2}>
              <ellipse cx="0" cy="20" rx="70" ry="20" />
              <ellipse cx="48" cy="11" rx="46" ry="18" />
              <ellipse cx="-38" cy="22" rx="32" ry="14" />
            </g>
          </g>
          <g transform="translate(0, 152)">
            <g className="cloud-drift-3" fill={c.cloud} opacity={c.cloudOp2 * 0.85}>
              <ellipse cx="0" cy="18" rx="54" ry="16" />
              <ellipse cx="34" cy="11" rx="36" ry="15" />
            </g>
          </g>

          {/* Dark / Twilight Mode: High Crescent Moon, Scattered Stars & LARGE High Fireworks! */}
          {isDark && (
            <g>
              {/* High Glowing Crescent Moon */}
              <g transform="translate(1165, 76)">
                <circle cx="0" cy="0" r="46" fill="#FFE69A" opacity="0.12" />
                <circle cx="0" cy="0" r="32" fill="#FFE69A" opacity="0.16" />
                <path
                  d="M12 -22 A24 24 0 1 0 22 15 A19 19 0 1 1 12 -22 Z"
                  fill="#FFE69A"
                />
              </g>

              {/* High Twinkling Stars Scattered Across Sky (including behind Hero copy) */}
              {[
                { x: 148, y: 42, r: 2.4, cls: 'fairy-twinkle' },
                { x: 268, y: 98, r: 2.0, cls: 'fairy-twinkle-alt' },
                { x: 392, y: 36, r: 2.3, cls: 'fairy-twinkle' },
                { x: 510, y: 78, r: 1.9, cls: 'fairy-twinkle-alt' },
                { x: 645, y: 30, r: 2.2, cls: 'fairy-twinkle' },
                { x: 780, y: 66, r: 1.8, cls: 'fairy-twinkle-alt' },
                { x: 910, y: 34, r: 2.4, cls: 'fairy-twinkle' },
                { x: 1030, y: 88, r: 2.1, cls: 'fairy-twinkle-alt' },
                { x: 1275, y: 48, r: 2.2, cls: 'fairy-twinkle' },
                { x: 1340, y: 122, r: 1.9, cls: 'fairy-twinkle-alt' },
                { x: 190, y: 162, r: 2.0, cls: 'fairy-twinkle' },
                { x: 980, y: 158, r: 2.1, cls: 'fairy-twinkle-alt' }
              ].map((s, idx) => (
                <circle key={idx} className={s.cls} cx={s.x} cy={s.y} r={s.r} fill="#FFF2C2" />
              ))}

              {/* 5 LARGE, HIGH Pastel Fireworks Bursting High Across the Hero Sky */}
              <PastelFirework
                x={255}
                y={128}
                scale={1.45}
                colorMain="#F9B4BC"
                colorAlt="#FFE69A"
                className="firework-burst-1"
              />
              <PastelFirework
                x={510}
                y={104}
                scale={1.25}
                colorMain="#FFE69A"
                colorAlt="#F6A6A4"
                className="firework-burst-2"
              />
              <PastelFirework
                x={950}
                y={96}
                scale={1.55}
                colorMain="#9ED3F2"
                colorAlt="#F9B4BC"
                className="firework-burst-3"
              />
              <PastelFirework
                x={1245}
                y={162}
                scale={1.38}
                colorMain="#B9E3D3"
                colorAlt="#FFE69A"
                className="firework-burst-4"
              />
              <PastelFirework
                x={740}
                y={195}
                scale={1.32}
                colorMain="#D9CCF2"
                colorAlt="#FFE69A"
                className="firework-burst-5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Subtle Pastel Spring Blossom Branches Framing Hero Corners */}
      <TetCornerBranch side="left" variant="dao" showFirecracker className="hero-tet-branch" />
      <TetCornerBranch side="right" variant="mai" showFirecracker={false} className="hero-tet-branch" />

      {/* Compact Centered Hero Copy */}
      <div className="hero-sky-text">
        <div className="container">
          <div className="hero-centered-copy">
            <span className="hero-pill-kicker">XUÂN ĐINH MÙI · NHÀ TỤI TỚ</span>
            <h1>
              Gom Nắng Nhỏ
              <br />
              Gửi Yêu Thương To
            </h1>
            <p>
              Nhà Tụi Tớ là mái nhà nhỏ của những bạn trẻ năng động, cùng nhau mang mùa xuân ấm áp, phần quà nghĩa tình và tiếng cười đến với cộng đồng.
            </p>
            <div className="hero-centered-actions">
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-coral"
              >
                Khám phá hoạt động
              </a>
              <button type="button" className="btn btn-outline" onClick={scrollToAbout}>
                Về tụi tớ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Flat-Vector Spring Neighborhood + Tết Festival Plaza */}
      <div className="hero-town-wrap" aria-hidden="true">
        <svg
          className="hero-town-svg"
          viewBox="0 0 1440 330"
          preserveAspectRatio="xMidYMax meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="headlightRight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFE69A" stopOpacity={c.headlightOp} />
              <stop offset="100%" stopColor="#FFE69A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="headlightLeft" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#FFE69A" stopOpacity={c.headlightOp} />
              <stop offset="100%" stopColor="#FFE69A" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE69A" stopOpacity={isDark ? '0.95' : '0.82'} />
              <stop offset="60%" stopColor="#FFE69A" stopOpacity={isDark ? '0.38' : '0.24'} />
              <stop offset="100%" stopColor="#FFE69A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="windowWarm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? '#FFEAA8' : '#FFF7DA'} />
              <stop offset="100%" stopColor={isDark ? '#F9D67A' : '#FDECB2'} />
            </linearGradient>
            <linearGradient id="parkLawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c.lawnTop} />
              <stop offset="100%" stopColor={c.lawnBot} />
            </linearGradient>
          </defs>

          {/* Subtle Background City Silhouettes */}
          <g fill={c.silhouette} opacity="0.65">
            <rect x="40" y="46" width="96" height="190" rx="4" />
            <rect x="248" y="24" width="108" height="212" rx="4" />
            <rect x="652" y="40" width="110" height="196" rx="4" />
            <rect x="850" y="22" width="134" height="214" rx="4" />
            <rect x="1040" y="48" width="114" height="188" rx="4" />
            <rect x="1282" y="44" width="100" height="192" rx="4" />
          </g>

          {/* ==============================================================
              LEFT SPRING NEIGHBORHOOD HOUSES (Base y = 262)
              Every lantern & firecracker uses OUTER translate + INNER sway!
              ============================================================== */}

          {/* House 1 (x: 0..196): Warm Peach House with Anchored Lanterns & Câu Đối */}
          <g transform="translate(0, 66)">
            <rect x="104" y="-12" width="18" height="24" rx="2" fill="#9A8DA6" />
            <circle className="smoke-puff" cx="113" cy="-18" r="5" fill="#FFFFFF" />
            <circle className="smoke-puff-2" cx="118" cy="-22" r="4" fill="#FFFFFF" />
            <rect x="8" y="34" width="184" height="162" fill={c.house1Wall} />
            <polygon points="0,36 18,4 182,4 200,36" fill={c.roofDark} />
            {[28, 82, 136].map((wx) => (
              <g key={wx} transform={`translate(${wx}, 52)`}>
                <rect width="34" height="38" rx="3" fill="url(#windowWarm)" />
                <line x1="17" y1="0" x2="17" y2="38" stroke="#6B5E62" strokeWidth="1.3" />
                <line x1="0" y1="19" x2="34" y2="19" stroke="#6B5E62" strokeWidth="1.3" />
              </g>
            ))}
            <rect x="16" y="108" width="168" height="9" rx="2" fill="#FFF7F2" />
            <rect x="20" y="120" width="90" height="76" rx="2" fill="url(#windowWarm)" />
            <rect x="20" y="120" width="90" height="7" fill="#CE8577" />
            <rect x="116" y="124" width="26" height="72" rx="2" fill="#7D728A" />
            <rect x="111" y="130" width="4" height="30" rx="1.5" fill="#E8726E" />
            <rect x="143" y="130" width="4" height="30" rx="1.5" fill="#E8726E" />
            <rect x="148" y="120" width="36" height="76" rx="2" fill="url(#windowWarm)" />

            {/* Anchored Lanterns directly hanging from white trim (y = 117) */}
            {[28, 174].map((lx, i) => (
              <g key={lx} transform={`translate(${lx}, 117)`}>
                <g className={i === 0 ? 'lantern-sway' : 'lantern-sway-alt'}>
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#F2C557" strokeWidth="1.4" />
                  <ellipse cx="0" cy="12" rx="6.5" ry="6" fill="#EC7D7A" />
                  <rect x="-3" y="17.5" width="6" height="2" fill="#F2C557" />
                  <line x1="0" y1="19.5" x2="0" y2="25" stroke="#F2C557" strokeWidth="1.3" />
                </g>
              </g>
            ))}

            {/* Tết Gift Boxes & Bánh Chưng in Window */}
            <rect x="38" y="166" width="20" height="20" rx="3" fill="#9ED4BE" />
            <line x1="48" y1="166" x2="48" y2="186" stroke="#FFFDF8" strokeWidth="1.6" />
            <line x1="38" y1="176" x2="58" y2="176" stroke="#FFFDF8" strokeWidth="1.6" />
            <rect x="68" y="168" width="24" height="18" rx="3" fill="#EC7D7A" />
            <rect x="78" y="168" width="4" height="18" fill="#FBE082" />
          </g>

          {/* House 2 (x: 196..348): Tall Cream Townhouse with Anchored Firecrackers */}
          <g transform="translate(196, 28)">
            <rect x="6" y="34" width="140" height="200" fill={c.house2Wall} />
            <polygon points="0,36 76,2 152,36" fill={c.roofDark} />
            {[24, 92].map((wx) => (
              <g key={wx} transform={`translate(${wx}, 52)`}>
                <path d="M0 16 A17 17 0 0 1 34 16 V42 H0 Z" fill="url(#windowWarm)" />
                <line x1="17" y1="0" x2="17" y2="42" stroke="#6B6270" strokeWidth="1.3" />
                <line x1="0" y1="22" x2="34" y2="22" stroke="#6B6270" strokeWidth="1.3" />
              </g>
            ))}
            {[24, 92].map((wx) => (
              <g key={wx} transform={`translate(${wx}, 108)`}>
                <rect width="34" height="36" rx="3" fill="url(#windowWarm)" />
                <line x1="17" y1="0" x2="17" y2="36" stroke="#6B6270" strokeWidth="1.3" />
                <line x1="0" y1="18" x2="34" y2="18" stroke="#6B6270" strokeWidth="1.3" />
              </g>
            ))}
            <rect x="14" y="156" width="124" height="10" rx="2" fill="#EC8B88" />
            <rect x="16" y="170" width="84" height="64" rx="2" fill="url(#windowWarm)" />
            <rect x="108" y="172" width="32" height="62" rx="2" fill="#5D5A6E" />
            <rect x="118" y="188" width="12" height="12" rx="1.5" transform="rotate(45 124 194)" fill="#EC7D7A" />
            <circle cx="124" cy="194" r="2.2" fill="#FBE082" />
            <rect x="44" y="214" width="16" height="14" rx="3" fill="#EC7D7A" />
            <circle cx="52" cy="206" r="10" fill="#FBE082" />
            <circle cx="46" cy="202" r="5" fill="#FDEAA8" />
            <circle cx="58" cy="203" r="5" fill="#F5CC5C" />
            {/* Anchored Firecracker String hanging directly from awning (y = 166) */}
            <g transform="translate(103, 166)">
              <g className="lantern-sway">
                <line x1="0" y1="0" x2="0" y2="24" stroke="#F2C557" strokeWidth="1.2" />
                {[4, 10, 16, 22].map((fy, i) => (
                  <rect key={fy} x={i % 2 === 0 ? -4 : 0} y={fy} width="4.5" height="3" rx="1" fill="#EC7D7A" />
                ))}
              </g>
            </g>
          </g>

          {/* House 3 (x: 348..602): Spring-Decorated Corner House */}
          <g transform="translate(348, 50)">
            <rect x="6" y="34" width="242" height="178" fill={c.house3Wall} />
            <polygon points="0,36 16,10 238,10 254,36" fill={c.roofDark} />
            <polygon points="90,36 127,6 164,36" fill="#E89D96" />
            <path d="M117 36 A10 10 0 0 1 137 36 Z" fill="#FFF3C4" />
            {[36, 109, 182].map((wx) => (
              <g key={wx} transform={`translate(${wx}, 56)`}>
                <path d="M0 18 A18 18 0 0 1 36 18 V44 H0 Z" fill="url(#windowWarm)" />
                <line x1="18" y1="0" x2="18" y2="44" stroke="#6B6270" strokeWidth="1.3" />
                <line x1="0" y1="24" x2="36" y2="24" stroke="#6B6270" strokeWidth="1.3" />
              </g>
            ))}
            <rect x="28" y="118" width="198" height="14" rx="4" fill="#E58580" />
            <circle cx="115" cy="125" r="2.2" fill="#FFFDF8" opacity="0.85" />
            <circle cx="127" cy="125" r="3" fill="#FBE082" />
            <circle cx="139" cy="125" r="2.2" fill="#FFFDF8" opacity="0.85" />

            <rect x="30" y="144" width="78" height="68" rx="2" fill="url(#windowWarm)" />
            <rect x="114" y="146" width="30" height="66" rx="2" fill="#5D5A6E" />
            <rect x="109" y="152" width="3.8" height="32" rx="1.5" fill="#EC7D7A" />
            <rect x="145.2" y="152" width="3.8" height="32" rx="1.5" fill="#EC7D7A" />
            <circle cx="129" cy="170" r="7.5" fill="none" stroke="#FBE082" strokeWidth="2.6" />
            <circle cx="129" cy="170" r="2.6" fill="#EC7D7A" />
            <rect x="150" y="144" width="74" height="68" rx="2" fill="url(#windowWarm)" />
            <rect x="44" y="186" width="20" height="22" rx="3" fill="#EC7D7A" />
            <rect x="52" y="186" width="4" height="22" fill="#FBE082" />
            <rect x="68" y="190" width="16" height="18" rx="3" fill="#FBE082" />
            <rect x="166" y="192" width="18" height="16" rx="3" fill="#EC7D7A" />
            <circle cx="175" cy="184" r="9" fill="#F9B4BC" />
            <rect x="192" y="190" width="18" height="18" rx="3" fill="#B9E3D3" />

            {/* Fairy lights & Lanterns rendered AFTER windows so they always stay IN FRONT */}
            <path d="M34 134 Q80 146 127 134 Q174 146 220 134" fill="none" stroke="#D5B895" strokeWidth="1.2" />
            {[54, 80, 106, 148, 174, 200].map((fx, i) => (
              <circle
                key={fx}
                className={i % 2 === 0 ? 'fairy-twinkle' : 'fairy-twinkle-alt'}
                cx={fx}
                cy={i % 2 === 0 ? 140 : 141}
                r="2.6"
                fill={i % 2 === 0 ? '#FFE69A' : '#F9B4BC'}
              />
            ))}
            {[42, 212].map((lx, i) => (
              <g key={lx} transform={`translate(${lx}, 132)`}>
                <g className={i === 0 ? 'lantern-sway-alt' : 'lantern-sway'}>
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#F2C557" strokeWidth="1.3" />
                  <ellipse cx="0" cy="12" rx="6.5" ry="6" fill="#EC7D7A" />
                  <rect x="-3" y="17.5" width="6" height="1.8" fill="#F2C557" />
                  <line x1="0" y1="19" x2="0" y2="25" stroke="#F2C557" strokeWidth="1.3" />
                </g>
              </g>
            ))}
          </g>

          {/* ==============================================================
              OPEN TẾT FESTIVAL PLAZA: "NHÀ TỤI TỚ" (x = 602..1192, Base y = 262)
              ============================================================== */}
          <g>
            {/* Spring Park Grass */}
            <path d="M598 222 Q740 198 896 210 T1196 220 L1196 262 L598 262 Z" fill="url(#parkLawn)" />

            {/* GROUNDED Blooming Spring Hoa Đào & Hoa Mai Trees (Planted deep in grass at y = 248!) */}
            {[
              { x: 636, main: '#F9B4BC', light: '#FCD4D9', dark: '#EC95A0', dots: '#FFE69A' },
              { x: 756, main: '#FBE082', light: '#FCEEB4', dark: '#ECCB60', dots: '#FFFDF7' },
              { x: 1034, main: '#FBE082', light: '#FCEEB4', dark: '#ECCB60', dots: '#FFFDF7' },
              { x: 1152, main: '#F9B4BC', light: '#FCD4D9', dark: '#EC95A0', dots: '#FFE69A' }
            ].map((t, idx) => (
              <g key={t.x} transform={`translate(${t.x}, 248)`}>
                <g className={idx % 2 === 0 ? 'tree-sway' : 'tree-sway-alt'}>
                  <rect x="-5" y="-56" width="10" height="60" rx="4" fill="#9E8276" />
                  <circle cx="0" cy="-76" r="30" fill={t.main} />
                  <circle cx="-18" cy="-66" r="20" fill={t.light} />
                  <circle cx="18" cy="-68" r="19" fill={t.dark} />
                  <TreeBlossoms
                    points={[[-12, -86], [8, -80], [-20, -62], [16, -64], [0, -66], [12, -92]]}
                    color={t.dots}
                    alt="#FFFDF8"
                  />
                </g>
              </g>
            ))}

            {/* Festival Wooden Poles */}
            <rect x="786" y="88" width="6" height="174" rx="3" fill="#B8967E" />
            <rect x="1002" y="88" width="6" height="174" rx="3" fill="#B8967E" />

            {/* Overhead Tết Garlands — Exact Bezier-aligned Flags directly touching the Rope */}
            <polygon points="623,117 638,120 628,136" fill="#EC7D7A" />
            <polygon points="654,123 669,124 660,141" fill="#FBE082" />
            <polygon points="685,124 700,124 692,141" fill="#F9B4BC" />
            <polygon points="716,122 731,119 725,136" fill="#FBE082" />
            <polygon points="746,115 762,109 757,127" fill="#EC7D7A" />
            <path d="M596 108 Q692 146 789 94" fill="none" stroke="#CFA988" strokeWidth="1.8" />

            {[
              { lx: 832, ly: 106 },
              { lx: 896, ly: 113 },
              { lx: 961, ly: 106 }
            ].map(({ lx, ly }, i) => (
              <g key={lx} transform={`translate(${lx}, ${ly})`}>
                <g className={i % 2 === 0 ? 'lantern-sway' : 'lantern-sway-alt'}>
                  <line x1="0" y1="0" x2="0" y2="7" stroke="#F2C557" strokeWidth="1.4" />
                  <ellipse cx="0" cy="14" rx="8" ry="7.5" fill={i === 1 ? '#FBE082' : '#EC7D7A'} />
                  <rect x="-4" y="21" width="8" height="2" fill="#F2C557" />
                  <line x1="0" y1="23" x2="0" y2="30" stroke="#EC7D7A" strokeWidth="1.4" />
                </g>
              </g>
            ))}
            <path d="M789 94 Q896 132 1005 94" fill="none" stroke="#CFA988" strokeWidth="1.8" />

            <polygon points="1032,106 1047,112 1036,127" fill="#EC7D7A" />
            <polygon points="1062,116 1077,120 1068,136" fill="#FBE082" />
            <polygon points="1093,122 1108,123 1100,139" fill="#F9B4BC" />
            <polygon points="1123,122 1139,121 1132,137" fill="#FBE082" />
            <polygon points="1154,119 1169,115 1164,132" fill="#EC7D7A" />
            <path d="M1005 94 Q1100 144 1196 108" fill="none" stroke="#CFA988" strokeWidth="1.8" />

            {/* Floating Festive Tết Balloons tied to booths */}
            <g className="balloon-sway">
              <line x1="690" y1="168" x2="684" y2="118" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="684" cy="108" rx="9" ry="11" fill="#EC7D7A" />
              <line x1="702" y1="168" x2="708" y2="126" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="708" cy="116" rx="8" ry="10" fill="#FBE082" />
            </g>
            <g className="balloon-sway-alt">
              <line x1="1096" y1="170" x2="1104" y2="120" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="1104" cy="110" rx="9" ry="11" fill="#F9B4BC" />
              <line x1="1086" y1="170" x2="1080" y2="130" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="1080" cy="120" rx="8" ry="10" fill="#FBE082" />
            </g>

            {/* Drifting Festive Petals & Gold Sparkles above Stage */}
            <g className="confetti-drift-1">
              <circle cx="818" cy="148" r="2.6" fill="#F9B4BC" />
              <circle cx="944" cy="138" r="2.4" fill="#FBE082" />
              <circle cx="878" cy="130" r="2.2" fill="#EC7D7A" />
            </g>
            <g className="confetti-drift-2">
              <circle cx="848" cy="142" r="2.4" fill="#FBE082" />
              <circle cx="974" cy="146" r="2.6" fill="#F9B4BC" />
              <circle cx="912" cy="136" r="2.2" fill="#B9E3D3" />
            </g>

            {/* LEFT TẾT BOOTH: Gian hàng Câu Đối & Bao Lì Xì */}
            <g transform="translate(632, 162)">
              <rect x="8" y="30" width="5" height="66" fill="#C29C82" />
              <rect x="111" y="30" width="5" height="66" fill="#C29C82" />
              <polygon points="0,32 10,8 114,8 124,32" fill="#EC7D7A" />
              <polygon points="24,32 30,8 50,8 48,32" fill="#FFF7E4" />
              <polygon points="74,32 72,8 92,8 98,32" fill="#FFF7E4" />
              <rect x="18" y="34" width="9" height="22" rx="2" fill="#EC7D7A" />
              <line x1="22.5" y1="38" x2="22.5" y2="51" stroke="#FBE082" strokeWidth="1.4" strokeDasharray="3 2" />
              <rect x="97" y="34" width="9" height="22" rx="2" fill="#EC7D7A" />
              <line x1="101.5" y1="38" x2="101.5" y2="51" stroke="#FBE082" strokeWidth="1.4" strokeDasharray="3 2" />
              <g className="crowd-sway-a">
                <line className="wave-arm" x1="71" y1="58" x2="80" y2="44" stroke="#FAD9C6" strokeWidth="4" strokeLinecap="round" />
                <circle cx="62" cy="46" r="7.5" fill="#FAD9C6" />
                <path d="M54.5 45 C55 38 69 38 69.5 45 Z" fill="#585468" />
                <rect x="52" y="54" width="20" height="16" rx="6" fill="#FBE082" />
              </g>
              <rect x="6" y="66" width="112" height="30" rx="4" fill="#FFFDF8" />
              <rect x="6" y="66" width="112" height="7" rx="2" fill="#E89D96" />
              <rect x="20" y="57" width="8" height="10" rx="1.5" fill="#EC7D7A" />
              <rect x="31" y="57" width="8" height="10" rx="1.5" fill="#EC7D7A" />
              <rect x="86" y="56" width="14" height="11" rx="2" fill="#FBE082" />
            </g>

            {/* CENTER TẾT FESTIVAL STAGE: "NHÀ TỤI TỚ" */}
            <g transform="translate(806, 134)">
              <rect x="12" y="18" width="156" height="86" rx="10" fill="#FFFDF8" />
              <path d="M12 28 Q12 18 22 18 H158 Q168 18 168 28 V42 H12 Z" fill="#E67A77" />
              <circle cx="30" cy="30" r="4" fill="#FBE082" />
              <circle cx="150" cy="30" r="4" fill="#FBE082" />
              <text
                x="90"
                y="34"
                textAnchor="middle"
                fill="#FFFDF8"
                fontFamily="Quicksand, sans-serif"
                fontWeight="800"
                fontSize="11"
                letterSpacing="1.8"
              >
                XUÂN ĐINH MÙI 2027
              </text>
              {[28, 52, 128, 152].map((bx, i) => (
                <circle
                  key={bx}
                  className={i % 2 === 0 ? 'fairy-twinkle' : 'fairy-twinkle-alt'}
                  cx={bx}
                  cy="45"
                  r="2.5"
                  fill="#FFE69A"
                />
              ))}
              <path d="M44 104 A46 44 0 0 1 136 104 Z" fill="#FFF0C4" opacity="0.78" />
              <circle cx="90" cy="64" r="13" fill="#FDE1DC" />
              <circle cx="90" cy="59.5" r="3.6" fill="#FBE082" />
              <circle cx="94" cy="63" r="3.6" fill="#FBE082" />
              <circle cx="92.5" cy="67.8" r="3.6" fill="#FBE082" />
              <circle cx="87.5" cy="67.8" r="3.6" fill="#FBE082" />
              <circle cx="86" cy="63" r="3.6" fill="#FBE082" />
              <circle cx="90" cy="64" r="2.2" fill="#EC7D7A" />

              <g className="note-float-1" fill="#EC7D7A">
                <circle cx="114" cy="70" r="3" />
                <rect x="116" y="59" width="1.8" height="11" />
                <rect x="116" y="59" width="6" height="2.4" rx="1" />
              </g>
              <g className="note-float-2" fill="#D99B26">
                <circle cx="64" cy="72" r="2.8" />
                <rect x="66" y="62" width="1.8" height="10" />
              </g>

              <g transform="translate(76, 68)">
                <g className="stage-performer">
                  <rect x="8" y="24" width="4.5" height="13" rx="2" fill="#FFF2E8" />
                  <rect x="15.5" y="24" width="4.5" height="13" rx="2" fill="#FFF2E8" />
                  <path d="M5 11 H23 L24 31 H4 Z" fill="#F29490" />
                  <circle cx="14" cy="5.5" r="6.2" fill="#FAD9C6" />
                  <path d="M8 5 C8.5 -1 19.5 -1 20 5 Z" fill="#585468" />
                  <g className="guitar-strum">
                    <ellipse cx="16" cy="21" rx="7.5" ry="5.5" fill="#E8B884" />
                    <rect x="21" y="17" width="12" height="3" rx="1.5" transform="rotate(-18 21 17)" fill="#8E6C52" />
                  </g>
                </g>
              </g>

              {/* Potted Hoa Mai & Hoa Đào sitting directly on stage platform (y = 86 + 18 = 104) */}
              <g transform="translate(26, 86)">
                <rect x="-7" y="6" width="14" height="12" rx="3" fill="#EC7D7A" />
                <circle cx="0" cy="-2" r="10" fill="#FBE082" />
                <circle cx="-6" cy="-5" r="5" fill="#FCEEB4" />
                <circle cx="6" cy="-4" r="5" fill="#F2C557" />
              </g>
              <g transform="translate(154, 86)">
                <rect x="-7" y="6" width="14" height="12" rx="3" fill="#EC7D7A" />
                <circle cx="0" cy="-2" r="10" fill="#F9B4BC" />
                <circle cx="-6" cy="-5" r="5" fill="#FCD4D9" />
                <circle cx="6" cy="-4" r="5" fill="#EC95A0" />
              </g>

              <rect x="0" y="104" width="180" height="18" rx="4" fill="#DFB892" />
              <rect x="0" y="104" width="180" height="5" rx="2" fill="#EC7D7A" />
            </g>

            {/* RIGHT TẾT BOOTH: Gian hàng Bánh Chưng & Quà Xuân */}
            <g transform="translate(1032, 162)">
              <rect x="8" y="30" width="5" height="66" fill="#C29C82" />
              <rect x="111" y="30" width="5" height="66" fill="#C29C82" />
              <polygon points="0,32 10,8 114,8 124,32" fill="#FBE082" />
              <polygon points="24,32 30,8 50,8 48,32" fill="#FFFDF8" />
              <polygon points="74,32 72,8 92,8 98,32" fill="#FFFDF8" />
              <g className="crowd-sway-b">
                <line className="wave-arm-alt" x1="53" y1="58" x2="44" y2="44" stroke="#FAD9C6" strokeWidth="4" strokeLinecap="round" />
                <circle cx="62" cy="46" r="7.5" fill="#FAD9C6" />
                <path d="M54.5 45 C55 38 69 38 69.5 45 Z" fill="#4E495C" />
                <rect x="52" y="54" width="20" height="16" rx="6" fill="#EC7D7A" />
              </g>
              <rect x="6" y="66" width="112" height="30" rx="4" fill="#FFFDF8" />
              <rect x="6" y="66" width="112" height="7" rx="2" fill="#E8C7A8" />
              <rect x="18" y="54" width="14" height="12" rx="2" fill="#88C9A8" />
              <line x1="25" y1="54" x2="25" y2="66" stroke="#FFFDF8" strokeWidth="1.2" />
              <line x1="18" y1="60" x2="32" y2="60" stroke="#FFFDF8" strokeWidth="1.2" />
              <rect x="36" y="56" width="13" height="10" rx="2" fill="#88C9A8" />
              <rect x="88" y="54" width="18" height="12" rx="2" fill="#EC7D7A" />
              <rect x="95" y="54" width="3.5" height="12" fill="#FBE082" />
            </g>

            {/* LIVELY TẾT FESTIVAL CROWD IN PASTEL ÁO DÀI */}
            {[
              { x: 644, y: 228, shirt: '#F9B4BC', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'right' },
              { x: 676, y: 234, shirt: '#FBE082', hair: '#4E495C', kid: true, balloon: '#EC7D7A', anim: 'crowd-sway-b', wave: 'left' },
              { x: 716, y: 229, shirt: '#EC8B88', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 762, y: 228, shirt: '#9ED4BE', hair: '#4E495C', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'right' },
              { x: 804, y: 227, shirt: '#FBE082', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 836, y: 233, shirt: '#F9B4BC', hair: '#585468', kid: true, balloon: '#FBE082', anim: 'crowd-sway-b', wave: 'left' },
              { x: 868, y: 226, shirt: '#EC7D7A', hair: '#4E495C', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 900, y: 228, shirt: '#D9CCF2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'right' },
              { x: 932, y: 233, shirt: '#FBE082', hair: '#4E495C', kid: true, balloon: '#F9B4BC', anim: 'crowd-sway-a', wave: 'left' },
              { x: 964, y: 227, shirt: '#9ED3F2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'both' },
              { x: 1002, y: 229, shirt: '#F9B4BC', hair: '#4E495C', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'left' },
              { x: 1046, y: 228, shirt: '#FBE082', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'right' },
              { x: 1080, y: 234, shirt: '#EC8B88', hair: '#4E495C', kid: true, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 1114, y: 228, shirt: '#9ED4BE', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'left' },
              { x: 1148, y: 229, shirt: '#F9B4BC', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'right' }
            ].map((p, idx) => (
              <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
                <ellipse cx="11" cy={p.kid ? 25 : 31} rx={p.kid ? 7 : 9} ry="2.2" fill="#6F8C7E" opacity="0.22" />
                <g className={p.anim} style={{ animationDelay: `${(idx % 5) * -0.45}s` }}>
                  {p.balloon && (
                    <g className="balloon-sway">
                      <line x1="16" y1="10" x2="21" y2="-16" stroke="#ABA2B8" strokeWidth="1" />
                      <ellipse cx="22" cy="-23" rx="6.5" ry="8" fill={p.balloon} />
                    </g>
                  )}
                  {p.kid ? (
                    <>
                      {(p.wave === 'left' || p.wave === 'both') && (
                        <line className="wave-arm-alt" x1="6" y1="11" x2="1" y2="2" stroke="#FAD9C6" strokeWidth="2.8" strokeLinecap="round" />
                      )}
                      {(p.wave === 'right' || p.wave === 'both') && (
                        <line className="wave-arm" x1="16" y1="11" x2="21" y2="2" stroke="#FAD9C6" strokeWidth="2.8" strokeLinecap="round" />
                      )}
                      <rect x="7" y="17" width="3.2" height="8" rx="1.5" fill="#FFF2E8" />
                      <rect x="11.5" y="17" width="3.2" height="8" rx="1.5" fill="#FFF2E8" />
                      <rect x="5" y="8" width="12" height="11" rx="5" fill={p.shirt} />
                      <circle cx="11" cy="3.5" r="4.8" fill="#FAD9C6" />
                      <path d="M6.2 3 C6.7 -1.5 15.3 -1.5 15.8 3 Z" fill={p.hair} />
                    </>
                  ) : (
                    <>
                      {(p.wave === 'left' || p.wave === 'both') && (
                        <line className="wave-arm-alt" x1="6" y1="13" x2="0" y2="1" stroke="#FAD9C6" strokeWidth="3.2" strokeLinecap="round" />
                      )}
                      {(p.wave === 'right' || p.wave === 'both') && (
                        <line className="wave-arm" x1="18" y1="13" x2="24" y2="1" stroke="#FAD9C6" strokeWidth="3.2" strokeLinecap="round" />
                      )}
                      <rect x="7" y="21" width="3.8" height="10" rx="1.8" fill="#FFF2E8" />
                      <rect x="12.5" y="21" width="3.8" height="10" rx="1.8" fill="#FFF2E8" />
                      <path d="M5 9 H18.5 L20 26 H3.5 Z" fill={p.shirt} />
                      <circle cx="11.8" cy="4.2" r="5.5" fill="#FAD9C6" />
                      <path d="M6.3 3.8 C6.8 -1.5 16.8 -1.5 17.3 3.8 Z" fill={p.hair} />
                    </>
                  )}
                </g>
              </g>
            ))}
          </g>

          {/* ==============================================================
              RIGHT ANCHOR HOUSE WITH PROPERLY ANCHORED LANTERNS & FIRECRACKERS
              ============================================================== */}
          <g transform="translate(1192, 66)">
            <rect x="148" y="-12" width="18" height="22" rx="2" fill="#9A8DA6" />
            <rect x="4" y="34" width="240" height="162" fill={c.house4Wall} />
            <polygon points="0,36 18,4 232,4 248,36" fill={c.roofDark} />
            {[36, 108, 180].map((wx, idx) => (
              <g key={wx} transform={`translate(${wx}, 52)`}>
                {idx === 1 ? (
                  <>
                    <path d="M0 18 A18 18 0 0 1 36 18 V40 H0 Z" fill="url(#windowWarm)" />
                    <line x1="18" y1="0" x2="18" y2="40" stroke="#6B5E62" strokeWidth="1.3" />
                    <line x1="0" y1="22" x2="36" y2="22" stroke="#6B5E62" strokeWidth="1.3" />
                  </>
                ) : (
                  <>
                    <rect width="34" height="38" rx="3" fill="url(#windowWarm)" />
                    <line x1="17" y1="0" x2="17" y2="38" stroke="#6B5E62" strokeWidth="1.3" />
                    <line x1="0" y1="19" x2="34" y2="19" stroke="#6B5E62" strokeWidth="1.3" />
                  </>
                )}
              </g>
            ))}
            <rect x="22" y="108" width="204" height="9" rx="2" fill="#FFF7F2" />
            <rect x="26" y="120" width="92" height="76" rx="2" fill="url(#windowWarm)" />
            <rect x="130" y="120" width="92" height="76" rx="2" fill="url(#windowWarm)" />
            {/* Anchored Lanterns directly hanging from white trim (y = 117) */}
            {[38, 210].map((lx, i) => (
              <g key={lx} transform={`translate(${lx}, 117)`}>
                <g className={i === 0 ? 'lantern-sway' : 'lantern-sway-alt'}>
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#F2C557" strokeWidth="1.3" />
                  <ellipse cx="0" cy="12" rx="6.5" ry="6" fill="#EC7D7A" />
                  <line x1="0" y1="18" x2="0" y2="24" stroke="#F2C557" strokeWidth="1.3" />
                </g>
              </g>
            ))}
            {/* Anchored Firecracker String directly hanging from white trim (y = 117) */}
            <g transform="translate(124, 117)">
              <g className="lantern-sway-alt">
                <line x1="0" y1="0" x2="0" y2="28" stroke="#F2C557" strokeWidth="1.2" />
                {[4, 10, 16, 22].map((fy, i) => (
                  <rect key={fy} x={i % 2 === 0 ? -4 : 0} y={fy} width="4.5" height="3" rx="1" fill="#EC7D7A" />
                ))}
              </g>
            </g>
            <rect x="50" y="170" width="18" height="18" rx="3" fill="#88C9A8" />
            <rect x="76" y="166" width="18" height="22" rx="3" fill="#EC7D7A" />
            <rect x="166" y="168" width="22" height="20" rx="3" fill="#FBE082" />
          </g>

          {/* Blooming Spring Street Trees in Grounded Pots & Glowing Lamps */}
          {[
            { bx: 196, color: '#F9B4BC', light: '#FCD4D9', dark: '#EC95A0' },
            { bx: 602, color: '#FBE082', light: '#FCEEB4', dark: '#ECCB60' },
            { bx: 1192, color: '#F9B4BC', light: '#FCD4D9', dark: '#EC95A0' }
          ].map((t, i) => (
            <g key={t.bx} transform={`translate(${t.bx}, 262)`}>
              <g className={i % 2 === 0 ? 'tree-sway' : 'tree-sway-alt'}>
                <rect x="-4" y="-22" width="8" height="22" rx="3" fill="#8E756B" />
                <circle cx="0" cy="-34" r="21" fill={t.color} />
                <circle cx="-12" cy="-26" r="15" fill={t.light} />
                <circle cx="13" cy="-28" r="14" fill={t.dark} />
                <circle cx="-6" cy="-38" r="2.6" fill="#FFFDF8" />
                <circle cx="8" cy="-32" r="2.4" fill="#FFFDF8" />
              </g>
              <polygon points="-10,-2 10,-2 8,6 -8,6" fill="#E38A7D" />
            </g>
          ))}

          {[348, 789, 1005].map((lx) => (
            <g key={lx} transform={`translate(${lx}, 198)`}>
              <circle cx="0" cy="4" r={c.lampRadius} fill="url(#lampGlow)" />
              <rect x="-2.5" y="8" width="5" height="56" rx="2" fill="#8E8799" />
              <circle cx="0" cy="4" r="7" fill="#FFF5C8" />
            </g>
          ))}

          {/* ==============================================================
              SIDEWALK & ARTICULATED WALKING PEOPLE (Base y = 258..280)
              ============================================================== */}
          <rect x="0" y="258" width="1440" height="20" fill={c.sidewalk} />
          <rect x="0" y="276" width="1440" height="4" fill={c.curb} />

          {/* Walker 1 (Walking Right) */}
          <g transform="translate(0, 233)">
            <g className="walker-right-1">
              <ellipse cx="14" cy="36" rx="10" ry="2.4" fill="#5D596E" opacity="0.16" />
              <rect className="leg-swing-a" x="11" y="23" width="4.2" height="13" rx="2" fill="#4E5568" />
              <rect className="leg-swing-b" x="12.5" y="23" width="4.2" height="13" rx="2" fill="#687086" />
              <rect x="6" y="11" width="16" height="15" rx="7" fill="#FBE082" />
              <circle cx="14" cy="5.5" r="6" fill="#FAD9C6" />
              <path d="M8 5 C8 -1 20 -1 20 5 Z" fill="#585468" />
              <rect x="20" y="14" width="11" height="9" rx="2" fill="#EC7D7A" />
              <rect x="25" y="14" width="2" height="9" fill="#FBE082" />
            </g>
          </g>

          {/* Puppy trotting behind Walker 1 */}
          <g transform="translate(0, 255)">
            <g className="puppy-trot">
              <rect className="puppy-leg-a" x="5" y="9" width="2.4" height="5" rx="1" fill="#C9986B" />
              <rect className="puppy-leg-b" x="13" y="9" width="2.4" height="5" rx="1" fill="#C9986B" />
              <rect x="3" y="4" width="14" height="7" rx="3.5" fill="#E6B88A" />
              <circle cx="16" cy="4" r="4" fill="#E6B88A" />
            </g>
          </g>

          {/* Walker 2 (Walking Left — Pastel Pink Áo Dài) */}
          <g transform="translate(0, 233)">
            <g className="walker-left-1">
              <ellipse cx="14" cy="36" rx="10" ry="2.4" fill="#5D596E" opacity="0.16" />
              <rect className="leg-swing-b" x="11" y="23" width="4" height="13" rx="2" fill="#FFF2E8" />
              <rect className="leg-swing-a" x="12.5" y="23" width="4" height="13" rx="2" fill="#F2E2D8" />
              <path d="M7 11 H21 L23 27 H5 Z" fill="#F9B4BC" />
              <circle cx="14" cy="5.5" r="6" fill="#FAD9C6" />
              <path d="M8 6 C8 -1 20 -1 20 6 Z" fill="#4E495C" />
              <rect className="arm-swing" x="3" y="16" width="7.5" height="9" rx="2" fill="#EC7D7A" />
            </g>
          </g>

          {/* Walker 3 (Walking Right — Strolling Kid) */}
          <g transform="translate(0, 240)">
            <g className="walker-right-2">
              <ellipse cx="11" cy="29" rx="8" ry="2" fill="#5D596E" opacity="0.15" />
              <rect className="leg-swing-a" x="9" y="19" width="3.5" height="10" rx="1.6" fill="#4E5568" />
              <rect className="leg-swing-b" x="10.5" y="19" width="3.5" height="10" rx="1.6" fill="#687086" />
              <rect x="5" y="9" width="12.5" height="12" rx="5.5" fill="#EC8B88" />
              <circle cx="11.2" cy="4.2" r="4.8" fill="#FAD9C6" />
              <path d="M6.4 4 C7 -1 15.5 -1 16 4 Z" fill="#585468" />
            </g>
          </g>

          {/* ==============================================================
              RIGHT-HAND TRAFFIC STREET (y = 280..330, Clean Van without roof branch!)
              ============================================================== */}
          <rect x="0" y="280" width="1440" height="50" fill={c.road} />
          <line x1="0" y1="305" x2="1440" y2="305" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="24 20" opacity={isDark ? '0.65' : '0.9'} />

          {/* UPPER LANE (Driving Left): Slate-Teal Sedan */}
          <g transform="translate(0, 261)">
            <g className="car-drive-left-1">
              <polygon points="4,22 -48,14 -48,30 4,27" fill="url(#headlightLeft)" />
              <ellipse cx="44" cy="34" rx="40" ry="3.8" fill="#636D7A" opacity="0.22" />
              <path d="M4 28 Q4 18 16 17 L28 6 H62 L74 17 Q84 18 84 28 V30 H4 Z" fill="#6B98AD" />
              <path d="M29 17 L34 9 H58 L64 17 Z" fill="#EAF5FA" />
              <rect x="3" y="21" width="4" height="4" rx="1.5" fill="#FFE69A" />
              <rect x="80" y="21" width="4" height="4" rx="1.5" fill="#F28482" />
              <g className="wheel-spin">
                <circle cx="22" cy="30" r="6.8" fill="#3B3D4A" />
                <circle cx="22" cy="30" r="2.8" fill="#FFFDF8" />
                <line x1="22" y1="26.5" x2="22" y2="33.5" stroke="#3B3D4A" strokeWidth="1.3" />
              </g>
              <g className="wheel-spin">
                <circle cx="66" cy="30" r="6.8" fill="#3B3D4A" />
                <circle cx="66" cy="30" r="2.8" fill="#FFFDF8" />
                <line x1="66" y1="26.5" x2="66" y2="33.5" stroke="#3B3D4A" strokeWidth="1.3" />
              </g>
            </g>
          </g>

          {/* UPPER LANE (Driving Left): Butter-Yellow Mini Hatchback */}
          <g transform="translate(0, 263)">
            <g className="car-drive-left-2">
              <polygon points="4,21 -42,14 -42,29 4,26" fill="url(#headlightLeft)" />
              <ellipse cx="36" cy="32" rx="32" ry="3.5" fill="#636D7A" opacity="0.22" />
              <path d="M4 26 Q4 17 14 16 L24 6 H50 Q62 6 66 18 L68 28 H4 Z" fill="#F2CF78" />
              <path d="M24 16 L28 9 H48 L54 16 Z" fill="#FFFDF7" />
              <rect x="3" y="20" width="4" height="4" rx="1.5" fill="#FFF8D4" />
              <g className="wheel-spin">
                <circle cx="19" cy="28" r="6.5" fill="#3B3D4A" />
                <circle cx="19" cy="28" r="2.6" fill="#FFFDF8" />
                <line x1="19" y1="24.5" x2="19" y2="31.5" stroke="#3B3D4A" strokeWidth="1.2" />
              </g>
              <g className="wheel-spin">
                <circle cx="53" cy="28" r="6.5" fill="#3B3D4A" />
                <circle cx="53" cy="28" r="2.6" fill="#FFFDF8" />
                <line x1="53" y1="24.5" x2="53" y2="31.5" stroke="#3B3D4A" strokeWidth="1.2" />
              </g>
            </g>
          </g>

          {/* LOWER LANE (Driving Right): Clean Pastel Van (NO floating roof flower!) */}
          <g transform="translate(0, 277)">
            <g className="car-drive-right-1">
              <polygon points="104,26 154,18 154,36 104,32" fill="url(#headlightRight)" />
              <ellipse cx="54" cy="40" rx="48" ry="4" fill="#636D7A" opacity="0.24" />
              <rect x="4" y="4" width="70" height="31" rx="4" fill="#FFFDF8" />
              <rect x="4" y="25" width="70" height="5" fill="#F9B4BC" />
              <rect x="4" y="30" width="70" height="5" rx="1" fill="#F2E4E4" />
              <path
                d="M39 20 C39 20 33 16.5 33 13 C33 11.2 34.4 10 36 10 C37.2 10 38.2 10.7 39 11.6 C39.8 10.7 40.8 10 42 10 C43.6 10 45 11.2 45 13 C45 16.5 39 20 39 20Z"
                fill="#EC7D7A"
              />
              <path d="M74 10 H94 Q102 10 104 20 L106 35 H74 Z" fill="#EC7D7A" />
              <path d="M79 14 H92 Q97 14 99 22 H79 Z" fill="#FFF4E4" />
              <rect x="102" y="25" width="4" height="5" rx="1.5" fill="#FFE69A" />
              <g className="wheel-spin">
                <circle cx="24" cy="36" r="7.5" fill="#3B3D4A" />
                <circle cx="24" cy="36" r="3" fill="#FFFDF8" />
                <line x1="24" y1="32" x2="24" y2="40" stroke="#3B3D4A" strokeWidth="1.4" />
              </g>
              <g className="wheel-spin">
                <circle cx="88" cy="36" r="7.5" fill="#3B3D4A" />
                <circle cx="88" cy="36" r="3" fill="#FFFDF8" />
                <line x1="88" y1="32" x2="88" y2="40" stroke="#3B3D4A" strokeWidth="1.4" />
              </g>
            </g>
          </g>

          {/* LOWER LANE (Driving Right): Terracotta-Coral Compact Car */}
          <g transform="translate(0, 284)">
            <g className="car-drive-right-2">
              <polygon points="78,22 128,15 128,31 78,27" fill="url(#headlightRight)" />
              <ellipse cx="41" cy="34" rx="36" ry="3.8" fill="#636D7A" opacity="0.25" />
              <path d="M4 28 Q4 19 14 17 L24 7 H54 L66 17 Q78 18 78 28 V30 H4 Z" fill="#DF8E7E" />
              <path d="M26 17 L30 10 H52 L58 17 Z" fill="#FFF5E6" />
              <rect x="74" y="21" width="4" height="4" rx="1.5" fill="#FFE69A" />
              <g className="wheel-spin">
                <circle cx="21" cy="30" r="6.8" fill="#3B3D4A" />
                <circle cx="21" cy="30" r="2.8" fill="#FFFDF8" />
                <line x1="21" y1="26.5" x2="21" y2="33.5" stroke="#3B3D4A" strokeWidth="1.3" />
              </g>
              <g className="wheel-spin">
                <circle cx="61" cy="30" r="6.8" fill="#3B3D4A" />
                <circle cx="61" cy="30" r="2.8" fill="#FFFDF8" />
                <line x1="61" y1="26.5" x2="61" y2="33.5" stroke="#3B3D4A" strokeWidth="1.3" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
