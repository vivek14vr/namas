export default function NamascrayLogo({ compact = false }) {
  return (
    <span className={`namascray-logo${compact ? ' namascray-logo--compact' : ''}`}>
      <svg
        className="namascray-logo__mark"
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="24" cy="24" r="22.5" />
        <path d="M14 33V15l20 18V15" />
      </svg>
      {!compact && <span className="namascray-logo__wordmark">Namascray</span>}
    </span>
  );
}
