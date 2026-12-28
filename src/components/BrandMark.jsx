export default function BrandMark({ size = 34 }) {
  return (
    <span
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '100px',
        backgroundColor: '#f3efe6',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.25)',
      }}
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 12.5C6.8 7.5 13.5 7.5 18 12.5C13.5 17.5 6.8 17.5 3.5 12.5Z"
          stroke="#0b0c0a"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 12.5L21.5 9.5V15.5L18 12.5Z"
          stroke="#0b0c0a"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8.2" cy="12.2" r="1.1" fill="#0b0c0a" />
      </svg>
    </span>
  );
}
