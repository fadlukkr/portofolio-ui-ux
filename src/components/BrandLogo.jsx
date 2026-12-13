export default function BrandLogo({ variant = 'light', size = 'sm' }) {
  const isLarge = size === 'lg';
  const iconDim = isLarge ? 72 : 38;
  const textColor = variant === 'light' ? '#FFFFFF' : '#2A180B';
  const subColor = variant === 'light' ? '#FDE8B0' : '#5C534D';

  return (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: isLarge ? 'column' : 'row',
        alignItems: 'center',
        gap: isLarge ? '0.85rem' : '0.65rem',
      }}
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        style={{
          filter: isLarge ? 'drop-shadow(0 12px 24px rgba(0,0,0,0.35))' : 'none',
          flexShrink: 0,
        }}
      >
        <circle cx="32" cy="32" r="30" fill="#8A5530" stroke="rgba(253,232,176,0.35)" strokeWidth="2" />
        <path
          d="M32 13C23.7157 13 17 19.6274 17 27.8049C17 37.9268 32 51 32 51C32 51 47 37.9268 47 27.8049C47 19.6274 39.2843 13 32 13Z"
          fill="#FFFFFF"
        />
        <path
          d="M24 25H37V31.2C37 34.1823 34.5823 36.6 31.6 36.6H29.4C26.4177 36.6 24 34.1823 24 31.2V25Z"
          fill="#8A5530"
        />
        <path
          d="M37 26.4H38.6C40.0359 26.4 41.2 27.5641 41.2 29C41.2 30.4359 40.0359 31.6 38.6 31.6H37"
          stroke="#8A5530"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M27.5 19.5V22.5M30.8 18.5V22.5M34.1 19.5V22.5"
          stroke="#8A5530"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <span style={{ display: 'flex', flexDirection: 'column', alignItems: isLarge ? 'center' : 'flex-start' }}>
        <span
          style={{
            fontSize: isLarge ? 'clamp(2.5rem, 6vw, 4rem)' : '1.22rem',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: textColor,
          }}
        >
          Kopi <span style={{ color: variant === 'light' ? '#E8A92A' : '#8A5530' }}>link</span>
        </span>
        {isLarge && (
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: subColor, marginTop: '0.35rem' }}>
            Temukan kopi favoritmu
          </span>
        )}
      </span>
    </span>
  );
}
