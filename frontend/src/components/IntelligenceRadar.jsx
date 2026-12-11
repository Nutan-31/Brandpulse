const CHIP_POSITIONS = [
  { top: '15%', left: '3%' },
  { top: '72%', right: '2%' },
  { top: '43%', right: '-2%' },
]

function getSignalLabel(signal) {
  if (typeof signal === 'string') return signal
  return signal?.tag || signal?.hashtag || ''
}

export default function IntelligenceRadar({
  brandName,
  signals = [],
}) {
  const visibleSignals = signals
    .map(getSignalLabel)
    .filter(Boolean)
    .slice(0, CHIP_POSITIONS.length)

  return (
    <div
      className="intelligence-radar"
      role="img"
      aria-label={`Decorative marketing signal radar for ${brandName || 'BrandPulse'}${visibleSignals.length ? `, featuring ${visibleSignals.join(', ')}` : ''}`}
    >
      <svg
        className="intelligence-radar-svg"
        viewBox="0 0 640 320"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="radar-line" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#DB4751" stopOpacity=".88" />
            <stop offset="52%" stopColor="#B8639E" stopOpacity=".82" />
            <stop offset="100%" stopColor="#6D65AD" stopOpacity=".48" />
          </linearGradient>
          <radialGradient id="radar-core">
            <stop offset="0%" stopColor="#DAE0FD" stopOpacity=".88" />
            <stop offset="42%" stopColor="#B8639E" stopOpacity=".48" />
            <stop offset="100%" stopColor="#6D65AD" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="radar-grid">
          <circle cx="320" cy="160" r="44" />
          <circle cx="320" cy="160" r="88" />
          <circle cx="320" cy="160" r="132" />
          <circle cx="320" cy="160" r="176" />
          <path d="M 320 0 V 320 M 160 160 H 480 M 207 47 L 433 273 M 433 47 L 207 273" />
        </g>

        <path
          className="radar-sweep"
          d="M 48 158 C 103 76, 134 234, 192 155 S 280 84, 321 159 S 402 235, 456 157 S 537 86, 592 158"
        />
        <path
          className="radar-wave"
          d="M 28 173 C 91 133, 119 196, 177 164 S 255 127, 317 164 S 391 202, 454 160 S 532 129, 612 166"
        />

        <g className="radar-markers">
          <circle cx="182" cy="112" r="4" />
          <circle cx="232" cy="213" r="3" />
          <circle cx="413" cy="105" r="4" />
          <circle cx="467" cy="199" r="3.5" />
          <circle cx="320" cy="160" r="33" className="radar-core-glow" />
          <circle cx="320" cy="160" r="5" className="radar-core-dot" />
        </g>
      </svg>

      <div className="intelligence-radar-center">
        <span>BRAND SIGNAL</span>
        <strong>{brandName || 'BrandPulse'}</strong>
      </div>

      {visibleSignals.map((signal, index) => (
        <span
          className={`radar-signal-chip radar-signal-chip-${index + 1}`}
          key={`${signal}-${index}`}
          style={CHIP_POSITIONS[index]}
        >
          <i />
          {signal.startsWith('#') ? signal : `#${signal}`}
        </span>
      ))}
    </div>
  )
}
