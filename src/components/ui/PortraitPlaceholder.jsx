import './PortraitPlaceholder.css';

export default function PortraitPlaceholder({ src, name, role }) {
  return (
    <div className="portrait-frame">
      <div className="portrait-inner">
        {src ? (
          <img
            src={src}
            alt={`${name} — ${role}`}
            className="portrait-image"
            loading="eager"
          />
        ) : (
          <div className="portrait-placeholder-content">
            <div className="portrait-avatar-ring" aria-hidden="true">
              <div className="portrait-avatar-core">
                <svg
                  viewBox="0 0 120 120"
                  width="110"
                  height="110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="avatarSil" x1="20" y1="15" x2="100" y2="110" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="44" r="20" fill="url(#avatarSil)" fillOpacity="0.88" />
                  <path
                    d="M24 104C24 83.0132 40.1177 68 60 68C79.8823 68 96 83.0132 96 104"
                    fill="url(#avatarSil)"
                    fillOpacity="0.72"
                  />
                </svg>
              </div>
            </div>
            <div className="portrait-meta">
              <span className="portrait-name">{name}</span>
              <span className="portrait-role">{role}</span>
            </div>
          </div>
        )}

        {!src && (
          <div className="portrait-badge-bar">
            <div className="portrait-badge">
              <span className="portrait-badge-dot" aria-hidden="true" />
              <span>Portrait Placeholder</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
