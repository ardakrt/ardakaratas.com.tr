import React from 'react';

export type KittyMood = 'curious' | 'pleading' | 'happy';

interface HelloKittySvgProps {
  mood: KittyMood;
  className?: string;
}

/**
 * Custom canonical Hello Kitty vector character:
 * - Wide horizontal-oval white head with integrated rounded ears
 * - Signature plump Stargazer-pink bow on her left ear (viewer's upper-right)
 * - Yellow horizontal-oval nose, 3 whiskers per cheek, NO mouth
 * - Dynamic expressive eyes reacting to user interaction
 */
export const HelloKittySvg: React.FC<HelloKittySvgProps> = ({ mood, className = '' }) => {
  return (
    <svg
      viewBox="0 0 220 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`hk-float overflow-visible ${className}`}
      role="img"
      aria-label="Hello Kitty"
    >
      <defs>
        <radialGradient id="hk-aura" cx="50%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FF6CA8" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#9D4EDD" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#11071C" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="hk-head-fill" x1="110" y1="30" x2="110" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="82%" stopColor="#FAF6FF" />
          <stop offset="100%" stopColor="#EAE0F5" />
        </linearGradient>

        <linearGradient id="hk-bow-grad" x1="126" y1="22" x2="184" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6FA8" />
          <stop offset="55%" stopColor="#F02E78" />
          <stop offset="100%" stopColor="#B81253" />
        </linearGradient>
      </defs>

      {/* Ambient violet-pink aura */}
      <circle cx="110" cy="104" r="88" fill="url(#hk-aura)" />
      {/* Static soft chin shadow (replaces expensive feDropShadow SVG filter) */}
      <ellipse cx="110" cy="168" rx="54" ry="8" fill="#07020D" opacity="0.45" />

      {/* Happy floating mini hearts */}
      {mood === 'happy' && (
        <g>
          <path
            className="hk-heart-1"
            d="M44 46 C44 41, 36 41, 36 46 C36 51, 44 56, 44 56 C44 56, 52 51, 52 46 C52 41, 44 41, 44 46 Z"
            fill="#FF6FA8"
          />
          <path
            className="hk-heart-2"
            d="M188 30 C188 26, 182 26, 182 30 C182 34, 188 38, 188 38 C188 38, 194 34, 194 30 C194 26, 188 26, 188 30 Z"
            fill="#FFD1E6"
          />
          <path
            className="hk-heart-3"
            d="M110 22 C110 18.5, 104.5 18.5, 104.5 22 C104.5 25.5, 110 29, 110 29 C110 29, 115.5 25.5, 115.5 22 C115.5 18.5, 110 18.5, 110 22 Z"
            fill="#FF4D8D"
          />
        </g>
      )}

      {/* Main Kitty Head + Ears Silhouette */}
      <g>
        <path
          d="M 48 80
             C 44 58, 46 36, 56 32
             C 66 28, 80 42, 90 54
             C 102 51, 118 51, 130 54
             C 140 42, 154 28, 164 32
             C 174 36, 176 58, 172 80
             C 182 95, 184 118, 173 136
             C 161 154, 138 164, 110 164
             C 82 164, 59 154, 47 136
             C 36 118, 38 95, 48 80 Z"
          fill="url(#hk-head-fill)"
          stroke="#25112E"
          strokeWidth="4.4"
          strokeLinejoin="round"
        />

        {/* Subtle inner ear blush hint (left ear only; right ear holds bow) */}
        <path
          d="M 57 44 C 62 42, 70 49, 76 57 C 68 60, 60 63, 55 68 C 53 58, 54 47, 57 44 Z"
          fill="#FFE4F0"
          opacity="0.7"
        />

        {/* Whiskers — Left (3 classic whiskers) */}
        <g stroke="#25112E" strokeWidth="3.8" strokeLinecap="round">
          <path d="M 19 102 Q 33 105 46 108" />
          <path d="M 15 118 Q 30 119 45 119" />
          <path d="M 21 135 Q 34 132 48 129" />
        </g>

        {/* Whiskers — Right (3 classic whiskers) */}
        <g stroke="#25112E" strokeWidth="3.8" strokeLinecap="round">
          <path d="M 201 102 Q 187 105 174 108" />
          <path d="M 205 118 Q 190 119 175 119" />
          <path d="M 199 135 Q 186 132 172 129" />
        </g>

        {/* Cheeks blush */}
        <ellipse
          cx="65"
          cy="128"
          rx="11"
          ry="6"
          fill="#FF6FA8"
          opacity={mood === 'curious' ? 0.22 : mood === 'pleading' ? 0.42 : 0.52}
        />
        <ellipse
          cx="155"
          cy="128"
          rx="11"
          ry="6"
          fill="#FF6FA8"
          opacity={mood === 'curious' ? 0.22 : mood === 'pleading' ? 0.42 : 0.52}
        />

        {/* Eyes by Mood */}
        {mood === 'curious' && (
          <g className="hk-eyes-blink">
            <ellipse cx="76" cy="113" rx="5.5" ry="7.4" fill="#25112E" />
            <circle cx="74.2" cy="110.2" r="1.6" fill="#FFFFFF" opacity="0.85" />
            <ellipse cx="144" cy="113" rx="5.5" ry="7.4" fill="#25112E" />
            <circle cx="142.2" cy="110.2" r="1.6" fill="#FFFFFF" opacity="0.85" />
          </g>
        )}

        {mood === 'pleading' && (
          <g>
            {/* Big shiny puppy eyes */}
            <ellipse cx="76" cy="113" rx="7.2" ry="9" fill="#25112E" />
            <circle cx="73.5" cy="109.2" r="2.9" fill="#FFFFFF" />
            <circle cx="78.8" cy="116" r="1.4" fill="#FFFFFF" opacity="0.9" />

            <ellipse cx="144" cy="113" rx="7.2" ry="9" fill="#25112E" />
            <circle cx="141.5" cy="109.2" r="2.9" fill="#FFFFFF" />
            <circle cx="146.8" cy="116" r="1.4" fill="#FFFFFF" opacity="0.9" />

            {/* Subtle worried brow tilt */}
            <path d="M 66 98 Q 75 95 83 99" stroke="#25112E" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
            <path d="M 137 99 Q 145 95 154 98" stroke="#25112E" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />

            {/* Cute sweat drop */}
            <path
              className="hk-sweat"
              d="M 55 78 C 55 78, 50 86, 50 89.5 C 50 92.5, 52.2 94.5, 55 94.5 C 57.8 94.5, 60 92.5, 60 89.5 C 60 86, 55 78, 55 78 Z"
              fill="#9CC9FF"
              stroke="#25112E"
              strokeWidth="2.2"
            />
          </g>
        )}

        {mood === 'happy' && (
          <g stroke="#25112E" strokeWidth="4.2" strokeLinecap="round" fill="none">
            <path d="M 67 116 Q 76 103 85 116" />
            <path d="M 135 116 Q 144 103 153 116" />
          </g>
        )}

        {/* Canonical Yellow Oval Nose (NO MOUTH) */}
        <ellipse
          cx="110"
          cy="124"
          rx="7.6"
          ry="5.2"
          fill="#FFD447"
          stroke="#25112E"
          strokeWidth="3.2"
        />
        <ellipse cx="108" cy="122.4" rx="2.3" ry="1.2" fill="#FFF4B8" opacity="0.9" />

        {/* Signature Plump Hello Kitty Bow on her left ear (viewer's upper-right) */}
        <g transform="translate(154, 52) rotate(24)">
          {/* Left bow wing */}
          <path
            d="M -6 -2 C -14 -18, -35 -18, -36 -2 C -37 14, -15 17, -6 4 Z"
            fill="url(#hk-bow-grad)"
            stroke="#25112E"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <ellipse cx="-18" cy="1" rx="6.5" ry="5" fill="#FF99C4" opacity="0.45" />
          <path d="M -11 0 C -17 -3, -22 -2, -23 1" stroke="#25112E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

          {/* Right bow wing */}
          <path
            d="M 6 -2 C 14 -18, 35 -18, 36 -2 C 37 14, 15 17, 6 4 Z"
            fill="url(#hk-bow-grad)"
            stroke="#25112E"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <ellipse cx="18" cy="1" rx="6.5" ry="5" fill="#FF99C4" opacity="0.45" />
          <path d="M 11 0 C 17 -3, 22 -2, 23 1" stroke="#25112E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

          {/* Center round knot */}
          <ellipse
            cx="0"
            cy="1"
            rx="10.2"
            ry="9.4"
            fill="#FF4D8D"
            stroke="#25112E"
            strokeWidth="3.8"
          />
          <ellipse cx="-2.5" cy="-2" rx="3.2" ry="2.2" fill="#FFB3D1" opacity="0.65" />
        </g>
      </g>
    </svg>
  );
};

interface HelloKittyBowIconProps {
  className?: string;
}

/**
 * Tiny delicate Hello Kitty pink bow emblem used beside "Bu çiçek sana".
 */
export const HelloKittyBowIcon: React.FC<HelloKittyBowIconProps> = ({ className = 'w-6 h-4' }) => (
  <svg viewBox="0 0 64 42" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M 27 19 C 20 5, 4 6, 4 21 C 4 36, 20 37, 27 23 Z"
      fill="#FF5E9C"
      stroke="#25112E"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M 37 19 C 44 5, 60 6, 60 21 C 60 36, 44 37, 37 23 Z"
      fill="#FF5E9C"
      stroke="#25112E"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="19" cy="21" r="3.2" fill="#FF9AC2" opacity="0.7" />
    <circle cx="45" cy="21" r="3.2" fill="#FF9AC2" opacity="0.7" />
    <ellipse cx="32" cy="21" rx="7.6" ry="7.2" fill="#F02E78" stroke="#25112E" strokeWidth="3" />
    <ellipse cx="30" cy="18.8" rx="2.4" ry="1.6" fill="#FFC2DC" opacity="0.75" />
  </svg>
);
