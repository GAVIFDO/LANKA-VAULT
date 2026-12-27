export function ChronicleMotif({ motif }) {
  if (motif === 'sigiriya') {
    return (
      <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="sig-glow" cx="50%" cy="44%" r="52%">
            <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#D4A15A" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="280" fill="url(#sig-glow)" />
        <circle cx="180" cy="116" r="96" stroke="rgba(212,161,90,0.22)" strokeDasharray="4 7" />
        <circle cx="180" cy="116" r="68" stroke="rgba(255,77,0,0.26)" />
        <path
          d="M108 188L124 106L140 84L172 78L206 80L228 96L240 132L254 188H108Z"
          fill="rgba(20,20,24,0.86)"
          stroke="rgba(244,244,245,0.45)"
          strokeWidth="1.2"
        />
        <path d="M138 92H216M130 108H226M126 126H236M120 148H244" stroke="rgba(212,161,90,0.34)" strokeWidth="0.9" />
        <path d="M142 78V66H198V78" stroke="#FF4D00" strokeWidth="1.3" />
        <path d="M156 66V58H184V66" stroke="#D4A15A" strokeWidth="1.1" />
        <path d="M56 208H304M74 224H286M98 240H262" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <rect x="132" y="200" width="96" height="8" rx="1" stroke="#FF4D00" strokeOpacity="0.65" />
        <rect x="92" y="216" width="54" height="8" rx="1" stroke="rgba(212,161,90,0.4)" />
        <rect x="214" y="216" width="54" height="8" rx="1" stroke="rgba(212,161,90,0.4)" />
        <line x1="180" y1="24" x2="180" y2="256" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
        <line x1="36" y1="188" x2="324" y2="188" stroke="rgba(212,161,90,0.45)" strokeWidth="1" />
        <circle cx="180" cy="58" r="2.6" fill="#FF4D00" />
      </svg>
    )
  }

  if (motif === 'anuradhapura') {
    return (
      <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="anu-glow" cx="50%" cy="54%" r="54%">
            <stop offset="0%" stopColor="#D4A15A" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#FF4D00" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="280" fill="url(#anu-glow)" />
        <ellipse cx="180" cy="212" rx="142" ry="30" stroke="rgba(212,161,90,0.28)" strokeDasharray="5 6" />
        <ellipse cx="180" cy="212" rx="116" ry="22" stroke="rgba(255,77,0,0.24)" />
        <path
          d="M84 196A96 96 0 0 1 276 196Z"
          fill="rgba(20,20,24,0.82)"
          stroke="rgba(244,244,245,0.42)"
          strokeWidth="1.2"
        />
        <path
          d="M116 196A64 64 0 0 1 244 196"
          stroke="rgba(212,161,90,0.34)"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
        <rect x="160" y="88" width="40" height="16" stroke="#D4A15A" strokeWidth="1.2" />
        <path d="M170 88L180 44L190 88" fill="rgba(255,77,0,0.18)" stroke="#FF4D00" strokeWidth="1.3" />
        <line x1="180" y1="30" x2="180" y2="44" stroke="#FFD08A" strokeWidth="1.4" />
        <circle cx="180" cy="28" r="2.8" fill="#FF4D00" />
        <path d="M62 196H298" stroke="rgba(244,244,245,0.35)" strokeWidth="1.1" />
        <path d="M40 232C90 224 128 240 180 232C232 224 270 240 320 232" stroke="rgba(212,161,90,0.38)" strokeWidth="1" />
        <path d="M52 246C102 238 136 252 180 246C224 238 258 252 308 246" stroke="rgba(255,77,0,0.28)" strokeWidth="0.9" />
      </svg>
    )
  }

  if (motif === 'perahera') {
    return (
      <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="per-glow" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.36" />
            <stop offset="50%" stopColor="#D4A15A" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="280" fill="url(#per-glow)" />
        <circle cx="180" cy="140" r="108" stroke="rgba(212,161,90,0.18)" strokeDasharray="3 8" />
        <circle cx="180" cy="140" r="82" stroke="rgba(255,77,0,0.28)" />
        <circle cx="180" cy="140" r="52" stroke="rgba(244,244,245,0.22)" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="180"
            y1="26"
            x2="180"
            y2={deg % 60 === 0 ? '48' : '38'}
            transform={`rotate(${deg} 180 140)`}
            stroke={deg % 60 === 0 ? '#FF4D00' : 'rgba(212,161,90,0.46)'}
            strokeWidth={deg % 60 === 0 ? '1.5' : '1'}
          />
        ))}
        <path
          d="M126 172L144 128L180 78L216 128L234 172H126Z"
          fill="rgba(20,20,24,0.8)"
          stroke="#D4A15A"
          strokeWidth="1.25"
        />
        <path
          d="M180 100C165 119 160 137 160 150C160 162 169 172 180 172C191 172 200 162 200 150C200 137 195 119 180 100Z"
          fill="rgba(255,77,0,0.18)"
          stroke="#FF4D00"
          strokeWidth="1.4"
        />
        <path d="M104 188C130 178 156 174 180 174C204 174 230 178 256 188" stroke="rgba(244,244,245,0.4)" strokeWidth="1.2" />
        <path d="M100 208H260" stroke="rgba(212,161,90,0.34)" strokeDasharray="6 6" />
        <circle cx="180" cy="144" r="4" fill="#FFD08A" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="gal-glow" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stopColor="#D4A15A" stopOpacity="0.26" />
          <stop offset="56%" stopColor="#FF4D00" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="280" fill="url(#gal-glow)" />
      <circle cx="180" cy="140" r="102" stroke="rgba(255,255,255,0.09)" />
      <circle cx="180" cy="140" r="76" stroke="rgba(212,161,90,0.28)" strokeDasharray="6 6" />
      <path
        d="M180 48L206 94L260 92L234 140L264 188L206 184L180 232L154 184L96 188L126 140L100 92L154 94L180 48Z"
        fill="rgba(20,20,24,0.82)"
        stroke="rgba(244,244,245,0.42)"
        strokeWidth="1.2"
      />
      <path
        d="M180 76L198 109L234 108L216 140L234 172L198 171L180 204L162 171L126 172L144 140L126 108L162 109L180 76Z"
        stroke="#D4A15A"
        strokeOpacity="0.58"
        strokeWidth="1"
      />
      <path d="M180 140L288 78L302 106L180 140Z" fill="rgba(255,77,0,0.14)" stroke="#FF4D00" strokeOpacity="0.5" strokeWidth="0.9" />
      <circle cx="180" cy="140" r="7" fill="rgba(255,77,0,0.25)" stroke="#FF4D00" strokeWidth="1.3" />
      <circle cx="180" cy="140" r="2.2" fill="#FFD08A" />
      <path d="M40 238C96 226 150 248 206 238C262 228 296 244 326 236" stroke="rgba(212,161,90,0.26)" strokeWidth="1" />
    </svg>
  )
}

export function CraftMotif({ motif }) {
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0B0B0E]">
      <div
        className="absolute inset-0"
        style={{
          background:
            motif === 'masks' || motif === 'folklore'
              ? 'radial-gradient(circle at 75% 25%, rgba(255,77,0,0.22), transparent 62%)'
              : 'radial-gradient(circle at 25% 30%, rgba(212,161,90,0.2), rgba(255,77,0,0.06) 52%, transparent 72%)',
        }}
      />
      <svg viewBox="0 0 320 112" className="relative h-full w-full" fill="none" aria-hidden="true">
        <g opacity="0.2">
          <line x1="0" y1="28" x2="320" y2="28" stroke="#FFFFFF" strokeWidth="0.5" />
          <line x1="0" y1="56" x2="320" y2="56" stroke="#FFFFFF" strokeWidth="0.5" />
          <line x1="0" y1="84" x2="320" y2="84" stroke="#FFFFFF" strokeWidth="0.5" />
        </g>

        {motif === 'masks' && (
          <g>
            <circle cx="160" cy="56" r="36" stroke="rgba(212,161,90,0.45)" strokeWidth="1.2" />
            <path d="M160 16C140 28 134 46 134 62C134 82 146 94 160 94C174 94 186 82 186 62C186 46 180 28 160 16Z" stroke="#F4F4F5" strokeOpacity="0.65" strokeWidth="1.2" />
            <circle cx="148" cy="50" r="5" stroke="#FF4D00" strokeWidth="1.4" />
            <circle cx="172" cy="50" r="5" stroke="#FF4D00" strokeWidth="1.4" />
            <path d="M148 72C154 78 166 78 172 72" stroke="#D4A15A" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M120 42C106 34 102 48 116 58M200 42C214 34 218 48 204 58" stroke="#FF4D00" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        )}

        {motif === 'dumbara' && (
          <g>
            {[72, 116, 160, 204, 248].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},28 ${cx + 18},56 ${cx},84 ${cx - 18},56`}
                  stroke={cx === 160 ? '#FF4D00' : 'rgba(212,161,90,0.58)'}
                  strokeWidth="1.2"
                />
                <polygon
                  points={`${cx},42 ${cx + 9},56 ${cx},70 ${cx - 9},56`}
                  fill={cx === 160 ? 'rgba(255,77,0,0.2)' : 'rgba(212,161,90,0.1)'}
                  stroke="rgba(244,244,245,0.4)"
                  strokeWidth="0.9"
                />
              </g>
            ))}
          </g>
        )}

        {motif === 'laksha' && (
          <g>
            <circle cx="160" cy="56" r="40" stroke="rgba(212,161,90,0.4)" strokeWidth="1.2" />
            <circle cx="160" cy="56" r="30" stroke="#FF4D00" strokeWidth="1.4" />
            <circle cx="160" cy="56" r="20" stroke="#FFD08A" strokeOpacity="0.7" strokeWidth="1.1" />
            <circle cx="160" cy="56" r="9" fill="rgba(255,77,0,0.24)" stroke="#F4F4F5" strokeOpacity="0.65" />
            <path d="M90 56H118M202 56H230" stroke="#D4A15A" strokeWidth="1.1" strokeDasharray="3 4" />
          </g>
        )}

        {motif === 'beeralu' && (
          <g>
            <path
              d="M64 84Q112 24 160 84Q208 24 256 84"
              stroke="rgba(244,244,245,0.55)"
              strokeWidth="1.2"
            />
            <path
              d="M64 28Q112 88 160 28Q208 88 256 28"
              stroke="rgba(212,161,90,0.52)"
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
            {[112, 160, 208].map((cx) => (
              <circle key={cx} cx={cx} cy="56" r="8" stroke="#FF4D00" strokeOpacity="0.75" strokeWidth="1.1" />
            ))}
          </g>
        )}

        {motif === 'brass' && (
          <g>
            <path
              d="M160 18C152 30 148 38 148 45C148 52 153 57 160 57C167 57 172 52 172 45C172 38 168 30 160 18Z"
              fill="rgba(255,77,0,0.22)"
              stroke="#FF4D00"
              strokeWidth="1.4"
            />
            <path d="M126 62H194L184 74H136L126 62Z" stroke="#D4A15A" strokeWidth="1.3" />
            <line x1="160" y1="74" x2="160" y2="92" stroke="#D4A15A" strokeWidth="1.4" />
            <path d="M138 92H182" stroke="rgba(244,244,245,0.6)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="160" cy="40" r="2.6" fill="#FFD08A" />
          </g>
        )}

        {motif === 'folklore' && (
          <g>
            <circle cx="160" cy="56" r="38" stroke="rgba(255,77,0,0.34)" strokeDasharray="5 6" />
            <path d="M160 16L170 46L200 56L170 66L160 96L150 66L120 56L150 46L160 16Z" stroke="#D4A15A" strokeWidth="1.25" />
            <circle cx="160" cy="56" r="10" fill="rgba(255,77,0,0.18)" stroke="#FF4D00" strokeWidth="1.3" />
            <circle cx="160" cy="56" r="2.5" fill="#FFD08A" />
          </g>
        )}
      </svg>
    </div>
  )
}
