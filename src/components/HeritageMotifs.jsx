export function ChronicleMotif({ motif }) {
  return (
    <svg viewBox="0 0 360 248" className="h-full w-full bg-[#15120F]" fill="none" aria-hidden="true">
      <circle cx="180" cy="124" r="82" stroke="#D8CEBD" strokeOpacity="0.24" strokeDasharray="4 6" />
      <circle cx="180" cy="124" r="52" stroke="#A84A2F" strokeOpacity="0.6" />
      {motif === 'sigiriya' ? (
        <path d="M110 176L128 96L154 78H206L232 104L250 176H110Z" stroke="#F5F0E6" strokeOpacity="0.7" />
      ) : (
        <path d="M100 176A80 80 0 0 1 260 176Z" stroke="#F5F0E6" strokeOpacity="0.7" />
      )}
    </svg>
  )
}

export function CraftMotif({ motif }) {
  return (
    <div className="relative h-36 w-full overflow-hidden border border-[#D8CEBD] bg-[#ECE4D4]">
      <svg viewBox="0 0 320 144" className="h-full w-full" fill="none" aria-hidden="true">
        <g opacity="0.45">
          <line x1="0" y1="36" x2="320" y2="36" stroke="#D8CEBD" strokeWidth="1" />
          <line x1="0" y1="72" x2="320" y2="72" stroke="#D8CEBD" strokeWidth="1" />
          <line x1="0" y1="108" x2="320" y2="108" stroke="#D8CEBD" strokeWidth="1" />
        </g>

        {motif === 'masks' && (
          <g>
            <circle cx="160" cy="72" r="42" stroke="#9A7B4F" strokeWidth="1.2" />
            <path d="M160 28C138 42 132 62 132 80C132 100 144 114 160 114C176 114 188 100 188 80C188 62 182 42 160 28Z" stroke="#231F1A" strokeWidth="1.2" />
            <circle cx="147" cy="66" r="5" stroke="#A84A2F" strokeWidth="1.3" />
            <circle cx="173" cy="66" r="5" stroke="#A84A2F" strokeWidth="1.3" />
            <path d="M148 90C155 96 165 96 172 90" stroke="#9A7B4F" strokeWidth="1.2" />
          </g>
        )}

        {motif === 'dumbara' && (
          <g>
            {[72, 116, 160, 204, 248].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},40 ${cx + 18},72 ${cx},104 ${cx - 18},72`}
                  stroke={cx === 160 ? '#A84A2F' : '#9A7B4F'}
                  strokeWidth="1.2"
                />
                <polygon
                  points={`${cx},56 ${cx + 9},72 ${cx},88 ${cx - 9},72`}
                  stroke="#231F1A"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        )}

        {motif === 'laksha' && (
          <g>
            <circle cx="160" cy="72" r="46" stroke="#9A7B4F" strokeWidth="1.1" />
            <circle cx="160" cy="72" r="34" stroke="#A84A2F" strokeWidth="1.35" />
            <circle cx="160" cy="72" r="22" stroke="#231F1A" strokeOpacity="0.7" strokeWidth="1" />
            <circle cx="160" cy="72" r="8" fill="#A84A2F" fillOpacity="0.18" stroke="#A84A2F" />
            <line x1="76" y1="72" x2="114" y2="72" stroke="#9A7B4F" strokeDasharray="3 4" />
            <line x1="206" y1="72" x2="244" y2="72" stroke="#9A7B4F" strokeDasharray="3 4" />
          </g>
        )}

        {motif === 'beeralu' && (
          <g>
            <path d="M56 106Q108 38 160 106Q212 38 264 106" stroke="#231F1A" strokeOpacity="0.72" strokeWidth="1.2" />
            <path d="M56 38Q108 106 160 38Q212 106 264 38" stroke="#9A7B4F" strokeWidth="1.1" strokeDasharray="4 4" />
            {[108, 160, 212].map((cx) => (
              <circle key={cx} cx={cx} cy="72" r="9" stroke="#A84A2F" strokeWidth="1.15" />
            ))}
          </g>
        )}

        {motif === 'brass' && (
          <g>
            <path
              d="M160 28C152 41 148 50 148 58C148 65 153 70 160 70C167 70 172 65 172 58C172 50 168 41 160 28Z"
              fill="#A84A2F"
              fillOpacity="0.14"
              stroke="#A84A2F"
              strokeWidth="1.3"
            />
            <path d="M126 78H194L184 91H136L126 78Z" stroke="#9A7B4F" strokeWidth="1.25" />
            <line x1="160" y1="91" x2="160" y2="112" stroke="#9A7B4F" strokeWidth="1.3" />
            <line x1="138" y1="112" x2="182" y2="112" stroke="#231F1A" strokeWidth="1.4" />
          </g>
        )}

        {motif === 'folklore' && (
          <g>
            <circle cx="160" cy="72" r="44" stroke="#9A7B4F" strokeDasharray="4 6" />
            <path d="M160 26L172 60L206 72L172 84L160 118L148 84L114 72L148 60L160 26Z" stroke="#231F1A" strokeWidth="1.2" />
            <circle cx="160" cy="72" r="10" fill="#A84A2F" fillOpacity="0.15" stroke="#A84A2F" strokeWidth="1.25" />
          </g>
        )}
      </svg>
    </div>
  )
}
