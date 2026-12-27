import { SITE_INFO } from '../data/siteData';

export default function NeighborhoodHero({ isDark = false }) {
  const scrollToAbout = () => {
    document.getElementById('gioi-thieu')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Twilight / Dusk colors for the neighborhood illustration when dark mode is active
  const c = isDark
    ? {
        cloud: '#3E375C',
        cloudOp1: 0.72,
        cloudOp2: 0.56,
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
        cloudOp1: 0.8,
        cloudOp2: 0.68,
        silhouette: '#E2E9F2',
        house1Wall: '#E8A89B',
        house2Wall: '#F5EBDC',
        house3Wall: '#FFFDF9',
        house4Wall: '#D99A90',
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
    <section className="neighborhood-hero" aria-label="Khu phố và lễ hội Nhà Tụi Tớ">
      {/* Compact Centered Hero Copy in Open Pastel Sky */}
      <div className="hero-sky-text">
        <div className="container">
          <div className="hero-centered-copy">
            <span className="hero-pill-kicker">NHÀ TỤI TỚ · CÔNG TÁC XÃ HỘI</span>
            <h1>
              Gom Nắng Nhỏ
              <br />
              Gửi Yêu Thương To
            </h1>
            <p>
              Nhà Tụi Tớ là mái nhà nhỏ của những bạn trẻ năng động, cùng nhau mang sách mới, áo ấm và tiếng cười ấm áp đến với các em nhỏ khắp mọi miền.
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

      {/* Full-width Flat-Vector Neighborhood + Lively "NHÀ TỤI TỚ" Festival Plaza */}
      <div className="hero-town-wrap" aria-hidden="true">
        <svg
          className="hero-town-svg"
          viewBox="0 0 1440 348"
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

          {/* Twinkling Twilight Stars & Pastel Crescent Moon (Dark/Twilight Mode Only) */}
          {isDark && (
            <g>
              <g transform="translate(1248, 34)">
                <circle cx="0" cy="0" r="26" fill="#FFE69A" opacity="0.14" />
                <path
                  d="M8 -14 A15 15 0 1 0 14 10 A12 12 0 1 1 8 -14 Z"
                  fill="#FFE69A"
                />
              </g>
              {[
                { x: 112, y: 24, r: 2.2, cls: 'fairy-twinkle' },
                { x: 230, y: 42, r: 1.8, cls: 'fairy-twinkle-alt' },
                { x: 420, y: 18, r: 2.1, cls: 'fairy-twinkle' },
                { x: 560, y: 36, r: 1.7, cls: 'fairy-twinkle-alt' },
                { x: 740, y: 20, r: 2.3, cls: 'fairy-twinkle' },
                { x: 960, y: 28, r: 1.9, cls: 'fairy-twinkle-alt' },
                { x: 1110, y: 18, r: 2.2, cls: 'fairy-twinkle' },
                { x: 1356, y: 46, r: 1.8, cls: 'fairy-twinkle-alt' }
              ].map((s, idx) => (
                <circle key={idx} className={s.cls} cx={s.x} cy={s.y} r={s.r} fill="#FFF2C2" />
              ))}
            </g>
          )}

          {/* Soft Drifting Clouds */}
          <g transform="translate(0, 6)">
            <g className="cloud-drift-1" fill={c.cloud} opacity={c.cloudOp1}>
              <ellipse cx="0" cy="18" rx="48" ry="15" />
              <ellipse cx="30" cy="11" rx="34" ry="15" />
              <ellipse cx="-24" cy="20" rx="26" ry="12" />
            </g>
          </g>
          <g transform="translate(0, 30)">
            <g className="cloud-drift-2" fill={c.cloud} opacity={c.cloudOp2}>
              <ellipse cx="0" cy="16" rx="56" ry="16" />
              <ellipse cx="38" cy="10" rx="36" ry="14" />
            </g>
          </g>

          {/* Subtle Background City Silhouettes */}
          <g fill={c.silhouette} opacity="0.68">
            <rect x="40" y="64" width="96" height="190" rx="4" />
            <rect x="248" y="42" width="108" height="212" rx="4" />
            <rect x="652" y="58" width="110" height="196" rx="4" />
            <rect x="850" y="40" width="134" height="214" rx="4" />
            <rect x="1040" y="66" width="114" height="188" rx="4" />
            <rect x="1282" y="62" width="100" height="192" rx="4" />
          </g>

          {/* ==============================================================
              LEFT NEIGHBORHOOD HOUSES (x = 0..602) — Base y = 280
              ============================================================== */}

          {/* House 1 (x: 0..196): Warm Pastel Peach House */}
          <g transform="translate(0, 84)">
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
            <rect x="148" y="120" width="36" height="76" rx="2" fill="url(#windowWarm)" />
            <rect x="38" y="166" width="20" height="20" rx="3" fill="#B9E3D3" />
            <rect x="46" y="166" width="4" height="20" fill="#EC7D7A" />
            <rect x="68" y="170" width="24" height="16" rx="3" fill="#F9DC82" />
          </g>

          {/* House 2 (x: 196..348): Tall Almond-Cream Townhouse */}
          <g transform="translate(196, 46)">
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
            <rect x="14" y="156" width="124" height="10" rx="2" fill="#89C3B0" />
            <rect x="16" y="170" width="84" height="64" rx="2" fill="url(#windowWarm)" />
            <rect x="108" y="172" width="32" height="62" rx="2" fill="#5D5A6E" />
            <circle cx="124" cy="194" r="7" fill="none" stroke="#B9E3D3" strokeWidth="3" />
            <rect x="44" y="214" width="16" height="14" rx="3" fill="#F6A6A4" />
            <circle cx="52" cy="208" r="9" fill="#9ED4BE" />
          </g>

          {/* House 3 (x: 348..602): Cozy Pastel Corner Shopfront (NO text on sign!) */}
          <g transform="translate(348, 68)">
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
            {/* Clean decorative awning bar without text */}
            <rect x="28" y="118" width="198" height="14" rx="4" fill="#7AB3A1" />
            <circle cx="115" cy="125" r="2.2" fill="#FFFDF8" opacity="0.8" />
            <circle cx="127" cy="125" r="2.8" fill="#F9DC82" />
            <circle cx="139" cy="125" r="2.2" fill="#FFFDF8" opacity="0.8" />

            <path d="M34 134 Q80 146 127 134 Q174 146 220 134" fill="none" stroke="#C7BBA9" strokeWidth="1.2" />
            {[54, 80, 106, 148, 174, 200].map((fx, i) => (
              <circle
                key={fx}
                className={i % 2 === 0 ? 'fairy-twinkle' : 'fairy-twinkle-alt'}
                cx={fx}
                cy={i % 2 === 0 ? 140 : 141}
                r="2.4"
                fill="#FFE69A"
              />
            ))}
            <rect x="30" y="144" width="78" height="68" rx="2" fill="url(#windowWarm)" />
            <rect x="114" y="146" width="30" height="66" rx="2" fill="#5D5A6E" />
            <circle cx="129" cy="170" r="7.5" fill="none" stroke="#B9E3D3" strokeWidth="2.8" />
            <circle cx="129" cy="170" r="2.4" fill="#F6A6A4" />
            <rect x="150" y="144" width="74" height="68" rx="2" fill="url(#windowWarm)" />
            <rect x="44" y="188" width="16" height="20" rx="2" fill="#9ED3F2" />
            <rect x="64" y="182" width="16" height="26" rx="2" fill="#F6A6A4" />
            <rect x="166" y="188" width="22" height="20" rx="3" fill="#D9CCF2" />
            <rect x="192" y="192" width="18" height="16" rx="3" fill="#B9E3D3" />
          </g>

          {/* ==============================================================
              OPEN FESTIVAL PLAZA: "NHÀ TỤI TỚ" (x = 602..1192, Base y = 280)
              ============================================================== */}
          <g>
            {/* Park Grass */}
            <path d="M598 240 Q740 216 896 228 T1196 238 L1196 280 L598 280 Z" fill="url(#parkLawn)" />

            {/* Park Trees Behind Festival */}
            {[636, 756, 1034, 1152].map((tx, idx) => (
              <g key={tx} transform={`translate(${tx}, 232)`}>
                <g className={idx % 2 === 0 ? 'tree-sway' : 'tree-sway-alt'}>
                  <rect x="-5" y="-44" width="10" height="46" rx="4" fill="#A59284" />
                  <circle cx="0" cy="-64" r="30" fill={idx % 2 === 0 ? '#A5D4C1' : '#B5DEC9'} />
                  <circle cx="-18" cy="-54" r="20" fill="#BCE3D2" />
                  <circle cx="18" cy="-56" r="19" fill="#95C7B3" />
                </g>
              </g>
            ))}

            {/* Festival Wooden Poles & Overhead Pastel Bunting Garlands */}
            <rect x="786" y="108" width="6" height="168" rx="3" fill="#B69F8A" />
            <rect x="1002" y="108" width="6" height="168" rx="3" fill="#B69F8A" />

            <path d="M596 126 Q692 164 789 114" fill="none" stroke="#B4AABF" strokeWidth="1.6" />
            <polygon points="622,136 638,141 628,156" fill="#F6A6A4" />
            <polygon points="654,144 670,147 661,163" fill="#F9DC82" />
            <polygon points="686,147 702,146 694,163" fill="#9ED3F2" />
            <polygon points="718,143 734,140 728,157" fill="#B9E3D3" />
            <polygon points="750,133 766,127 762,145" fill="#D9CCF2" />

            <path d="M789 114 Q896 152 1005 114" fill="none" stroke="#B4AABF" strokeWidth="1.6" />
            <polygon points="814,122 830,126 821,142" fill="#F9DC82" />
            <polygon points="848,130 864,132 856,148" fill="#F6A6A4" />
            <polygon points="886,134 902,134 894,150" fill="#B9E3D3" />
            <polygon points="924,132 940,130 932,146" fill="#D9CCF2" />
            <polygon points="960,126 976,121 970,138" fill="#9ED3F2" />

            <path d="M1005 114 Q1100 162 1196 126" fill="none" stroke="#B4AABF" strokeWidth="1.6" />
            <polygon points="1030,125 1046,131 1036,146" fill="#B9E3D3" />
            <polygon points="1062,136 1078,140 1069,156" fill="#F6A6A4" />
            <polygon points="1094,142 1110,143 1102,159" fill="#F9DC82" />
            <polygon points="1128,141 1144,139 1138,156" fill="#D9CCF2" />
            <polygon points="1160,135 1176,130 1172,147" fill="#9ED3F2" />

            {/* Floating Pastel Balloons */}
            <g className="balloon-sway">
              <line x1="690" y1="182" x2="684" y2="132" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="684" cy="122" rx="9" ry="11" fill="#F6A6A4" />
              <line x1="702" y1="182" x2="708" y2="140" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="708" cy="130" rx="8" ry="10" fill="#F9DC82" />
            </g>
            <g className="balloon-sway-alt">
              <line x1="1096" y1="184" x2="1104" y2="134" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="1104" cy="124" rx="9" ry="11" fill="#9ED3F2" />
              <line x1="1086" y1="184" x2="1080" y2="144" stroke="#B9B0C4" strokeWidth="1.1" />
              <ellipse cx="1080" cy="134" rx="8" ry="10" fill="#D9CCF2" />
            </g>

            {/* Drifting Festive Pastel Confetti Dots */}
            <g className="confetti-drift-1">
              <circle cx="818" cy="168" r="2.6" fill="#F6A6A4" />
              <circle cx="944" cy="158" r="2.4" fill="#F9DC82" />
              <circle cx="878" cy="148" r="2.2" fill="#9ED3F2" />
            </g>
            <g className="confetti-drift-2">
              <circle cx="848" cy="160" r="2.4" fill="#D9CCF2" />
              <circle cx="974" cy="166" r="2.6" fill="#B9E3D3" />
              <circle cx="912" cy="154" r="2.2" fill="#F6A6A4" />
            </g>

            {/* Left Festival Booth with Waving Volunteer */}
            <g transform="translate(632, 180)">
              <rect x="8" y="30" width="5" height="66" fill="#C9B39E" />
              <rect x="111" y="30" width="5" height="66" fill="#C9B39E" />
              <polygon points="0,32 10,8 114,8 124,32" fill="#F6A6A4" />
              <polygon points="24,32 30,8 50,8 48,32" fill="#FFFDF8" />
              <polygon points="74,32 72,8 92,8 98,32" fill="#FFFDF8" />
              {/* Waving Volunteer inside booth */}
              <g className="crowd-sway-a">
                <line className="wave-arm" x1="71" y1="58" x2="80" y2="44" stroke="#FAD9C6" strokeWidth="4" strokeLinecap="round" />
                <circle cx="62" cy="46" r="7.5" fill="#FAD9C6" />
                <path d="M54.5 45 C55 38 69 38 69.5 45 Z" fill="#585468" />
                <rect x="52" y="54" width="20" height="16" rx="6" fill="#F9DC82" />
              </g>
              <rect x="6" y="66" width="112" height="30" rx="4" fill="#FFFDF8" />
              <rect x="6" y="66" width="112" height="7" rx="2" fill="#E8C7A8" />
              <rect x="18" y="56" width="14" height="10" rx="2" fill="#9ED3F2" />
              <rect x="36" y="58" width="12" height="8" rx="2" fill="#B9E3D3" />
              <rect x="84" y="54" width="16" height="12" rx="2" fill="#D9CCF2" />
            </g>

            {/* Center Festival Mini-Stage: "NHÀ TỤI TỚ" */}
            <g transform="translate(806, 152)">
              <rect x="12" y="18" width="156" height="86" rx="10" fill="#FFFDF8" />
              <path d="M12 28 Q12 18 22 18 H158 Q168 18 168 28 V42 H12 Z" fill="#EC8B88" />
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
                NHÀ TỤI TỚ
              </text>
              {/* Twinkling fairy bulbs along stage banner */}
              {[28, 52, 128, 152].map((bx, i) => (
                <circle
                  key={bx}
                  className={i % 2 === 0 ? 'fairy-twinkle' : 'fairy-twinkle-alt'}
                  cx={bx}
                  cy="45"
                  r="2.4"
                  fill="#FFE69A"
                />
              ))}
              <path d="M44 104 A46 44 0 0 1 136 104 Z" fill="#FFF3D4" opacity="0.7" />
              <circle cx="90" cy="64" r="13" fill="#FDE1DC" />
              <path
                d="M90 70 C90 70 83 65.5 83 61.5 C83 59.3 84.8 57.8 86.8 57.8 C88.3 57.8 89.4 58.6 90 59.6 C90.6 58.6 91.7 57.8 93.2 57.8 C95.2 57.8 97 59.3 97 61.5 C97 65.5 90 70 90 70Z"
                fill="#EC7D7A"
              />
              {/* Floating Music Notes rising from guitar */}
              <g className="note-float-1" fill="#7B63B8">
                <circle cx="114" cy="70" r="3" />
                <rect x="116" y="59" width="1.8" height="11" />
                <rect x="116" y="59" width="6" height="2.4" rx="1" />
              </g>
              <g className="note-float-2" fill="#EC7D7A">
                <circle cx="64" cy="72" r="2.8" />
                <rect x="66" y="62" width="1.8" height="10" />
              </g>
              {/* Animated Acoustic Singer / MC on Stage */}
              <g transform="translate(76, 68)">
                <g className="stage-performer">
                  <rect x="8" y="24" width="4.5" height="13" rx="2" fill="#5D6478" />
                  <rect x="15.5" y="24" width="4.5" height="13" rx="2" fill="#5D6478" />
                  <rect x="5" y="11" width="18" height="16" rx="7" fill="#9ED3F2" />
                  <circle cx="14" cy="5.5" r="6.2" fill="#FAD9C6" />
                  <path d="M8 5 C8.5 -1 19.5 -1 20 5 Z" fill="#585468" />
                  <g className="guitar-strum">
                    <ellipse cx="16" cy="21" rx="7.5" ry="5.5" fill="#E8B884" />
                    <rect x="21" y="17" width="12" height="3" rx="1.5" transform="rotate(-18 21 17)" fill="#8E6C52" />
                  </g>
                </g>
              </g>
              {/* Speakers */}
              <rect x="22" y="80" width="16" height="24" rx="3" fill="#6D6580" />
              <circle cx="30" cy="88" r="4" fill="#9A91AD" />
              <circle cx="30" cy="98" r="3" fill="#9A91AD" />
              <rect x="142" y="80" width="16" height="24" rx="3" fill="#6D6580" />
              <circle cx="150" cy="88" r="4" fill="#9A91AD" />
              <circle cx="150" cy="98" r="3" fill="#9A91AD" />
              {/* Wooden Stage Platform */}
              <rect x="0" y="104" width="180" height="18" rx="4" fill="#DFC09C" />
              <rect x="0" y="104" width="180" height="5" rx="2" fill="#F2D8B8" />
            </g>

            {/* Right Festival Booth with Waving Volunteer */}
            <g transform="translate(1032, 180)">
              <rect x="8" y="30" width="5" height="66" fill="#C9B39E" />
              <rect x="111" y="30" width="5" height="66" fill="#C9B39E" />
              <polygon points="0,32 10,8 114,8 124,32" fill="#9ED3F2" />
              <polygon points="24,32 30,8 50,8 48,32" fill="#FFFDF8" />
              <polygon points="74,32 72,8 92,8 98,32" fill="#FFFDF8" />
              <g className="crowd-sway-b">
                <line className="wave-arm-alt" x1="53" y1="58" x2="44" y2="44" stroke="#FAD9C6" strokeWidth="4" strokeLinecap="round" />
                <circle cx="62" cy="46" r="7.5" fill="#FAD9C6" />
                <path d="M54.5 45 C55 38 69 38 69.5 45 Z" fill="#4E495C" />
                <rect x="52" y="54" width="20" height="16" rx="6" fill="#F6A6A4" />
              </g>
              <rect x="6" y="66" width="112" height="30" rx="4" fill="#FFFDF8" />
              <rect x="6" y="66" width="112" height="7" rx="2" fill="#E8C7A8" />
              <rect x="20" y="55" width="15" height="11" rx="2" fill="#F9DC82" />
              <circle cx="88" cy="60" r="6" fill="#B9E3D3" />
              <rect x="98" y="56" width="12" height="10" rx="2" fill="#F6A6A4" />
            </g>

            {/* LIVELY ANIMATED FESTIVAL CROWD (Waving hands, cheering, swaying to music!) */}
            {[
              { x: 644, y: 246, shirt: '#9ED3F2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'right' },
              { x: 676, y: 252, shirt: '#F9DC82', hair: '#4E495C', kid: true, balloon: '#F6A6A4', anim: 'crowd-sway-b', wave: 'left' },
              { x: 716, y: 247, shirt: '#D9CCF2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 762, y: 246, shirt: '#8CC5B2', hair: '#4E495C', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'right' },
              { x: 804, y: 245, shirt: '#F6A6A4', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 836, y: 251, shirt: '#9ED3F2', hair: '#585468', kid: true, balloon: '#F9DC82', anim: 'crowd-sway-b', wave: 'left' },
              { x: 868, y: 244, shirt: '#F9DC82', hair: '#4E495C', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 900, y: 246, shirt: '#D9CCF2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'right' },
              { x: 932, y: 251, shirt: '#F6A6A4', hair: '#4E495C', kid: true, balloon: '#B9E3D3', anim: 'crowd-sway-a', wave: 'left' },
              { x: 964, y: 245, shirt: '#8CC5B2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'both' },
              { x: 1002, y: 247, shirt: '#F9DC82', hair: '#4E495C', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'left' },
              { x: 1046, y: 246, shirt: '#9ED3F2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'right' },
              { x: 1080, y: 252, shirt: '#D9CCF2', hair: '#4E495C', kid: true, balloon: null, anim: 'crowd-sway-a', wave: 'both' },
              { x: 1114, y: 246, shirt: '#F6A6A4', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-b', wave: 'left' },
              { x: 1148, y: 247, shirt: '#8CC5B2', hair: '#585468', kid: false, balloon: null, anim: 'crowd-sway-a', wave: 'right' }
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
                      <rect x="7" y="17" width="3.2" height="8" rx="1.5" fill="#5D6478" />
                      <rect x="11.5" y="17" width="3.2" height="8" rx="1.5" fill="#5D6478" />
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
                      <rect x="7" y="21" width="3.8" height="10" rx="1.8" fill="#5D6478" />
                      <rect x="12.5" y="21" width="3.8" height="10" rx="1.8" fill="#5D6478" />
                      <rect x="4.5" y="9" width="14.5" height="14" rx="6" fill={p.shirt} />
                      <circle cx="11.8" cy="4.2" r="5.5" fill="#FAD9C6" />
                      <path d="M6.3 3.8 C6.8 -1.5 16.8 -1.5 17.3 3.8 Z" fill={p.hair} />
                    </>
                  )}
                </g>
              </g>
            ))}
          </g>

          {/* ==============================================================
              RIGHT ANCHOR HOUSE (x = 1192..1440, Base y = 280)
              ============================================================== */}
          <g transform="translate(1192, 84)">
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
            <rect x="50" y="170" width="18" height="18" rx="3" fill="#B9E3D3" />
            <rect x="76" y="166" width="18" height="22" rx="3" fill="#9ED3F2" />
            <rect x="166" y="168" width="22" height="20" rx="3" fill="#F9DC82" />
          </g>

          {/* Soft Street Bushes & Lamps */}
          {[196, 602, 1192].map((bx, i) => (
            <g key={bx} transform={`translate(${bx}, 280)`}>
              <g className={i % 2 === 0 ? 'tree-sway' : 'tree-sway-alt'}>
                <rect x="-4" y="-22" width="8" height="22" rx="3" fill="#8C7E76" />
                <circle cx="0" cy="-34" r="21" fill="#8FBAA9" />
                <circle cx="-12" cy="-26" r="15" fill="#A6CEBE" />
                <circle cx="13" cy="-28" r="14" fill="#7EA998" />
              </g>
            </g>
          ))}

          {[348, 789, 1005].map((lx) => (
            <g key={lx} transform={`translate(${lx}, 216)`}>
              <circle cx="0" cy="4" r={c.lampRadius} fill="url(#lampGlow)" />
              <rect x="-2.5" y="8" width="5" height="56" rx="2" fill="#8E8799" />
              <circle cx="0" cy="4" r="7" fill="#FFF5C8" />
            </g>
          ))}

          {/* ==============================================================
              SIDEWALK & WALKING PEOPLE WITH ARTICULATED SWINGING LEGS!
              (NO vertical bounce, genuine alternating leg stride!)
              ============================================================== */}
          <rect x="0" y="276" width="1440" height="20" fill={c.sidewalk} />
          <rect x="0" y="294" width="1440" height="4" fill={c.curb} />

          {/* Walker 1 (Walking Right — Articulated Striding Legs) */}
          <g transform="translate(0, 251)">
            <g className="walker-right-1">
              <ellipse cx="14" cy="36" rx="10" ry="2.4" fill="#5D596E" opacity="0.16" />
              {/* Striding Legs pivoting from hips */}
              <rect className="leg-swing-a" x="11" y="23" width="4.2" height="13" rx="2" fill="#4E5568" />
              <rect className="leg-swing-b" x="12.5" y="23" width="4.2" height="13" rx="2" fill="#687086" />
              {/* Torso & Head */}
              <rect x="6" y="11" width="16" height="15" rx="7" fill="#F29F9B" />
              <circle cx="14" cy="5.5" r="6" fill="#FAD9C6" />
              <path d="M8 5 C8 -1 20 -1 20 5 Z" fill="#585468" />
              {/* Carrying pastel gift box */}
              <rect x="20" y="14" width="11" height="9" rx="2" fill="#F9DC82" />
              <rect x="25" y="14" width="2" height="9" fill="#EC7D7A" />
            </g>
          </g>

          {/* Puppy trotting behind Walker 1 with moving legs */}
          <g transform="translate(0, 273)">
            <g className="puppy-trot">
              <rect className="puppy-leg-a" x="5" y="9" width="2.4" height="5" rx="1" fill="#C9986B" />
              <rect className="puppy-leg-b" x="13" y="9" width="2.4" height="5" rx="1" fill="#C9986B" />
              <rect x="3" y="4" width="14" height="7" rx="3.5" fill="#E6B88A" />
              <circle cx="16" cy="4" r="4" fill="#E6B88A" />
            </g>
          </g>

          {/* Walker 2 (Walking Left — Articulated Striding Legs & Swinging Arm) */}
          <g transform="translate(0, 251)">
            <g className="walker-left-1">
              <ellipse cx="14" cy="36" rx="10" ry="2.4" fill="#5D596E" opacity="0.16" />
              <rect className="leg-swing-b" x="11" y="23" width="4" height="13" rx="2" fill="#4E5568" />
              <rect className="leg-swing-a" x="12.5" y="23" width="4" height="13" rx="2" fill="#687086" />
              <path d="M7 11 H21 L23 26 H5 Z" fill="#8CC5B2" />
              <circle cx="14" cy="5.5" r="6" fill="#FAD9C6" />
              <path d="M8 6 C8 -1 20 -1 20 6 Z" fill="#4E495C" />
              <rect className="arm-swing" x="3" y="16" width="7.5" height="9" rx="2" fill="#FFFDF8" />
            </g>
          </g>

          {/* Walker 3 (Walking Right — Strolling Kid with Striding Legs) */}
          <g transform="translate(0, 258)">
            <g className="walker-right-2">
              <ellipse cx="11" cy="29" rx="8" ry="2" fill="#5D596E" opacity="0.15" />
              <rect className="leg-swing-a" x="9" y="19" width="3.5" height="10" rx="1.6" fill="#4E5568" />
              <rect className="leg-swing-b" x="10.5" y="19" width="3.5" height="10" rx="1.6" fill="#687086" />
              <rect x="5" y="9" width="12.5" height="12" rx="5.5" fill="#9ED3F2" />
              <circle cx="11.2" cy="4.2" r="4.8" fill="#FAD9C6" />
              <path d="M6.4 4 C7 -1 15.5 -1 16 4 Z" fill="#585468" />
            </g>
          </g>

          {/* ==============================================================
              RIGHT-HAND TRAFFIC STREET (y = 298..348, Center line y = 323)
              - Upper lane -> Right to Left
              - Lower lane -> Left to Right
              - NO text on delivery van, NO vertical bouncing!
              ============================================================== */}
          <rect x="0" y="298" width="1440" height="50" fill={c.road} />
          <line x1="0" y1="323" x2="1440" y2="323" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="24 20" opacity={isDark ? '0.65' : '0.9'} />

          {/* UPPER LANE (Driving Left): Slate-Teal Sedan */}
          <g transform="translate(0, 279)">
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
          <g transform="translate(0, 281)">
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

          {/* LOWER LANE (Driving Right): Clean Pastel Mint-Cream Van (NO text, cute heart emblem!) */}
          <g transform="translate(0, 295)">
            <g className="car-drive-right-1">
              <polygon points="104,26 154,18 154,36 104,32" fill="url(#headlightRight)" />
              <ellipse cx="54" cy="40" rx="48" ry="4" fill="#636D7A" opacity="0.24" />
              <rect x="4" y="4" width="70" height="31" rx="4" fill="#FFFDF8" />
              <rect x="4" y="25" width="70" height="5" fill="#B9E3D3" />
              <rect x="4" y="30" width="70" height="5" rx="1" fill="#E3EAE6" />
              {/* Cute Minimal Heart Emblem instead of text */}
              <path
                d="M39 20 C39 20 33 16.5 33 13 C33 11.2 34.4 10 36 10 C37.2 10 38.2 10.7 39 11.6 C39.8 10.7 40.8 10 42 10 C43.6 10 45 11.2 45 13 C45 16.5 39 20 39 20Z"
                fill="#F29490"
              />
              <path d="M74 10 H94 Q102 10 104 20 L106 35 H74 Z" fill="#6AA590" />
              <path d="M79 14 H92 Q97 14 99 22 H79 Z" fill="#E4F2F8" />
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
          <g transform="translate(0, 302)">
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
