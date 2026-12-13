"use client";

import type { KeyboardEvent } from "react";

type FacadeDrawingProps = {
  activeId: string;
  reduced: boolean;
  onSelect: (id: string) => void;
};

function onKey(event: KeyboardEvent<SVGGElement>, id: string, onSelect: (id: string) => void) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    onSelect(id);
  }
}

export function FacadeDrawing({ activeId, reduced, onSelect }: FacadeDrawingProps) {
  const part = (id: string) =>
    `facade-part${activeId === id ? " is-on" : ""}`;

  return (
    <div className={`facade-stage${reduced ? " is-still" : ""}`}>
      <svg
        viewBox="0 0 1080 640"
        className="facade-svg h-auto w-full"
        data-active={activeId}
        role="group"
        aria-label="Cephe sistemleri"
      >
        <defs>
          <linearGradient id="facade-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eef3f6" />
            <stop offset="48%" stopColor="#b7c9d4" />
            <stop offset="100%" stopColor="#7f97a6" />
          </linearGradient>
          <linearGradient id="facade-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d5dadf" />
            <stop offset="42%" stopColor="#9aa3ab" />
            <stop offset="100%" stopColor="#5e676f" />
          </linearGradient>
          <linearGradient id="facade-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c6670" />
            <stop offset="100%" stopColor="#2c333b" />
          </linearGradient>
          <linearGradient id="facade-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efeae2" />
            <stop offset="100%" stopColor="#d4cec4" />
          </linearGradient>
        </defs>

        <rect x="0" y="560" width="1080" height="80" fill="url(#facade-ground)" />
        <ellipse cx="530" cy="560" rx="430" ry="16" fill="#0e1115" opacity="0.2" />

        <g data-keep="shell">
          <rect x="58" y="72" width="452" height="26" fill="#14181d" />
          <rect x="500" y="96" width="470" height="22" fill="#14181d" />
          <polygon points="970,96 1040,124 1040,548 970,520" fill="#1a1f25" />
          <rect x="58" y="468" width="912" height="28" fill="#1b2026" />
          <rect x="58" y="536" width="912" height="24" fill="#12161b" />
        </g>

        <g
          data-system="giydirme-cephe"
          className={part("giydirme-cephe")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "giydirme-cephe"}
          aria-label="Giydirme Cephe"
          onClick={() => onSelect("giydirme-cephe")}
          onKeyDown={(event) => onKey(event, "giydirme-cephe", onSelect)}
        >
          <rect className="hit" x="70" y="108" width="410" height="186" fill="url(#facade-glass)" />
          <g className="curtain-grid">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
              <rect
                key={index}
                x={70 + index * 51}
                y="108"
                width="5"
                height="186"
                fill="#12161b"
              />
            ))}
            <rect x="70" y="196" width="410" height="5" fill="#12161b" />
          </g>
          <rect className="glass-sheen" x="78" y="116" width="120" height="70" fill="#fff" opacity="0.18" />
        </g>

        <g
          data-system="kompozit"
          className={part("kompozit")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "kompozit"}
          aria-label="Kompozit Cephe Kaplama"
          onClick={() => onSelect("kompozit")}
          onKeyDown={(event) => onKey(event, "kompozit", onSelect)}
        >
          <g className="substructure">
            {[0, 1, 2, 3, 4].map((index) => (
              <rect key={index} x={530 + index * 78} y="128" width="3" height="150" fill="#8d6a3a" />
            ))}
            <rect x="520" y="168" width="360" height="3" fill="#8d6a3a" />
            <rect x="520" y="214" width="360" height="3" fill="#8d6a3a" />
          </g>
          <rect className="panel panel-a" x="518" y="126" width="86" height="78" fill="url(#facade-metal)" />
          <rect className="panel panel-b" x="612" y="126" width="92" height="78" fill="url(#facade-panel)" />
          <rect className="panel panel-c" x="712" y="126" width="78" height="78" fill="url(#facade-metal)" />
          <rect className="panel panel-d" x="798" y="126" width="84" height="78" fill="url(#facade-panel)" />
          <rect className="panel panel-e" x="518" y="212" width="170" height="70" fill="url(#facade-panel)" />
          <rect className="panel panel-f" x="698" y="212" width="184" height="70" fill="url(#facade-metal)" />
        </g>

        <g
          data-system="pencere"
          className={part("pencere")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "pencere"}
          aria-label="Alüminyum Pencere Doğrama"
          onClick={() => onSelect("pencere")}
          onKeyDown={(event) => onKey(event, "pencere", onSelect)}
        >
          <rect x="628" y="140" width="78" height="96" fill="#12161b" />
          <rect x="636" y="148" width="62" height="40" fill="url(#facade-glass)" />
          <g className="sash-tilt">
            <rect x="636" y="192" width="62" height="36" fill="url(#facade-glass)" />
            <rect x="636" y="192" width="62" height="4" fill="#e8e6e1" />
          </g>
          <rect x="748" y="146" width="64" height="86" fill="#12161b" />
          <rect x="754" y="152" width="52" height="74" fill="url(#facade-glass)" />
        </g>

        <g
          data-system="surme"
          className={part("surme")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "surme"}
          aria-label="Sürme Sistemler"
          onClick={() => onSelect("surme")}
          onKeyDown={(event) => onKey(event, "surme", onSelect)}
        >
          <rect x="78" y="318" width="392" height="132" fill="#101418" />
          <rect x="86" y="326" width="184" height="116" fill="url(#facade-glass)" />
          <rect x="174" y="326" width="4" height="116" fill="#12161b" />
          <g className="sash-slide">
            <rect x="274" y="326" width="184" height="116" fill="url(#facade-glass)" />
            <rect x="360" y="326" width="5" height="116" fill="#e8e6e1" />
          </g>
          <rect x="78" y="442" width="392" height="6" fill="#3a414a" />
        </g>

        <g
          data-system="korkuluk"
          className={part("korkuluk")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "korkuluk"}
          aria-label="Cam ve Alüminyum Korkuluk"
          onClick={() => onSelect("korkuluk")}
          onKeyDown={(event) => onKey(event, "korkuluk", onSelect)}
        >
          <g className="rail-lift">
            <rect x="90" y="392" width="690" height="36" fill="#d5dde3" opacity="0.55" />
            <rect x="90" y="392" width="690" height="4" fill="#f4f1ea" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
              <rect key={index} x={110 + index * 80} y="392" width="4" height="36" fill="#c5ccd2" />
            ))}
          </g>
        </g>

        <g
          data-system="kis-bahcesi"
          className={part("kis-bahcesi")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "kis-bahcesi"}
          aria-label="Cam Balkon ve Kış Bahçesi"
          onClick={() => onSelect("kis-bahcesi")}
          onKeyDown={(event) => onKey(event, "kis-bahcesi", onSelect)}
        >
          <rect x="868" y="300" width="132" height="160" fill="#101418" />
          {[0, 1, 2, 3].map((index) => (
            <g key={index} className={`fold fold-${index + 1}`}>
              <rect
                x={874 + index * 30}
                y="308"
                width="28"
                height="144"
                fill="url(#facade-glass)"
              />
              <rect x={874 + index * 30} y="308" width="3" height="144" fill="#e8e6e1" />
            </g>
          ))}
        </g>

        <g
          data-system="vitrin"
          className={part("vitrin")}
          role="button"
          tabIndex={0}
          aria-pressed={activeId === "vitrin"}
          aria-label="Mağaza Vitrini ve Giriş Sistemleri"
          onClick={() => onSelect("vitrin")}
          onKeyDown={(event) => onKey(event, "vitrin", onSelect)}
        >
          <rect x="86" y="496" width="760" height="8" fill="#2a3138" />
          <rect x="300" y="508" width="520" height="48" fill="url(#facade-glass)" />
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <rect key={index} x={300 + index * 86} y="508" width="4" height="48" fill="#12161b" />
          ))}
          <g className="door-left">
            <rect x="150" y="504" width="62" height="52" fill="url(#facade-glass)" />
            <rect x="204" y="524" width="4" height="14" fill="#f4f1ea" />
          </g>
          <g className="door-right">
            <rect x="214" y="504" width="62" height="52" fill="url(#facade-glass)" />
            <rect x="218" y="524" width="4" height="14" fill="#f4f1ea" />
          </g>
        </g>
      </svg>
    </div>
  );
}
