export function ChronicleMotif({ motif }) {
  return (
    <svg viewBox="0 0 360 248" className="h-full w-full bg-[#ECE4D4]" fill="none" aria-hidden="true">
      <circle cx="180" cy="124" r="82" stroke="#9A7B4F" strokeOpacity="0.35" strokeDasharray="4 6" />
      <circle cx="180" cy="124" r="52" stroke="#A84A2F" strokeOpacity="0.65" />
      {motif === 'sigiriya' ? (
        <path d="M110 176L128 96L154 78H206L232 104L250 176H110Z" stroke="#231F1A" strokeOpacity="0.7" />
      ) : (
        <path d="M100 176A80 80 0 0 1 260 176Z" stroke="#231F1A" strokeOpacity="0.7" />
      )}
    </svg>
  )
}

export function CraftMotif({ motif, dark = false, tall = false }) {
  const frameBg = dark ? 'border-[#D8CEBD]/20 bg-[#15120F]' : 'border-[#D8CEBD] bg-[#ECE4D4]'
  const gridStroke = dark ? '#D8CEBD' : '#D8CEBD'
  const gridOpacity = dark ? '0.12' : '0.45'
  const ink = dark ? '#F5F0E6' : '#231F1A'
  const brass = dark ? '#C9A875' : '#9A7B4F'
  const terra = dark ? '#D46E4E' : '#A84A2F'

  return (
    <div
      className={`relative w-full overflow-hidden border ${frameBg} ${
        tall ? 'h-full min-h-[260px]' : 'aspect-[16/10]'
      }`}
    >
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <g opacity={gridOpacity}>
          <line x1="0" y1="50" x2="320" y2="50" stroke={gridStroke} strokeWidth="0.8" />
          <line x1="0" y1="100" x2="320" y2="100" stroke={gridStroke} strokeWidth="0.8" />
          <line x1="0" y1="150" x2="320" y2="150" stroke={gridStroke} strokeWidth="0.8" />
          <line x1="80" y1="0" x2="80" y2="200" stroke={gridStroke} strokeWidth="0.6" />
          <line x1="160" y1="0" x2="160" y2="200" stroke={gridStroke} strokeWidth="0.6" />
          <line x1="240" y1="0" x2="240" y2="200" stroke={gridStroke} strokeWidth="0.6" />
        </g>

        {motif === 'masks' && (
          <g>
            <circle cx="160" cy="100" r="56" stroke={brass} strokeWidth="1.2" />
            <path d="M160 44C132 62 124 88 124 110C124 134 140 154 160 154C180 154 196 134 196 110C196 88 188 62 160 44Z" stroke={ink} strokeWidth="1.2" />
            <circle cx="144" cy="92" r="6" stroke={terra} strokeWidth="1.3" />
            <circle cx="176" cy="92" r="6" stroke={terra} strokeWidth="1.3" />
            <path d="M144 122C152 130 168 130 176 122" stroke={brass} strokeWidth="1.2" />
          </g>
        )}

        {motif === 'dumbara' && (
          <g>
            {[64, 112, 160, 208, 256].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},60 ${cx + 22},100 ${cx},140 ${cx - 22},100`}
                  stroke={cx === 160 ? terra : brass}
                  strokeWidth="1.2"
                />
                <polygon
                  points={`${cx},80 ${cx + 11},100 ${cx},120 ${cx - 11},100`}
                  stroke={ink}
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        )}

        {motif === 'laksha' && (
          <g>
            <circle cx="160" cy="100" r="64" stroke={brass} strokeWidth="1" />
            <circle cx="160" cy="100" r="46" stroke={terra} strokeWidth="1.35" />
            <circle cx="160" cy="100" r="28" stroke={ink} strokeOpacity="0.72" strokeWidth="1" />
            <circle cx="160" cy="100" r="10" fill={terra} fillOpacity="0.2" stroke={terra} />
            <line x1="56" y1="100" x2="96" y2="100" stroke={brass} strokeDasharray="3 4" />
            <line x1="224" y1="100" x2="264" y2="100" stroke={brass} strokeDasharray="3 4" />
          </g>
        )}

        {motif === 'beeralu' && (
          <g>
            <path d="M40 144Q100 56 160 144Q220 56 280 144" stroke={ink} strokeOpacity="0.7" strokeWidth="1.2" />
            <path d="M40 56Q100 144 160 56Q220 144 280 56" stroke={brass} strokeWidth="1.1" strokeDasharray="4 4" />
            {[100, 160, 220].map((cx) => (
              <circle key={cx} cx={cx} cy="100" r="12" stroke={terra} strokeWidth="1.2" />
            ))}
          </g>
        )}

        {motif === 'brass' && (
          <g>
            <path
              d="M160 40C149 58 144 70 144 80C144 90 151 97 160 97C169 97 176 90 176 80C176 70 171 58 160 40Z"
              fill={terra}
              fillOpacity="0.16"
              stroke={terra}
              strokeWidth="1.3"
            />
            <path d="M116 108H204L190 124H130L116 108Z" stroke={brass} strokeWidth="1.25" />
            <line x1="160" y1="124" x2="160" y2="152" stroke={brass} strokeWidth="1.3" />
            <line x1="130" y1="152" x2="190" y2="152" stroke={ink} strokeWidth="1.4" />
          </g>
        )}

        {motif === 'folklore' && (
          <g>
            <circle cx="160" cy="100" r="60" stroke={brass} strokeDasharray="4 6" />
            <path d="M160 36L176 84L224 100L176 116L160 164L144 116L96 100L144 84L160 36Z" stroke={ink} strokeWidth="1.2" />
            <circle cx="160" cy="100" r="14" fill={terra} fillOpacity="0.16" stroke={terra} strokeWidth="1.25" />
          </g>
        )}
      </svg>
    </div>
  )
}
