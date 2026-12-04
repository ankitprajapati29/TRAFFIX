const SVG_NS = "http://www.w3.org/2000/svg";

const vehicleColors = {
  red: {
    light: "#ff806d",
    main: "#e84d40",
    dark: "#922d2a",
    glass: "#172c2c"
  },
  blue: {
    light: "#91d3ff",
    main: "#438fd0",
    dark: "#24517f",
    glass: "#172c2c"
  },
  yellow: {
    light: "#ffe68a",
    main: "#e6b943",
    dark: "#96702a",
    glass: "#172c2c"
  },
  green: {
    light: "#c3efa0",
    main: "#77b96a",
    dark: "#426b42",
    glass: "#172c2c"
  },
  purple: {
    light: "#d5c1ff",
    main: "#9874d0",
    dark: "#60468d",
    glass: "#172c2c"
  },
  silver: {
    light: "#f1f4ed",
    main: "#aab8b1",
    dark: "#65766f",
    glass: "#172c2c"
  }
};

export function createCarVisual(vehicle) {
  const color = vehicleColors[vehicle.color] ?? vehicleColors.blue;
  const gradientId = `car-gradient-${vehicle.id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const svg = document.createElementNS(SVG_NS, "svg");

  const isVertical = vehicle.direction === "vertical";

  svg.setAttribute("viewBox", isVertical ? "0 0 100 200" : "0 0 200 100");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("car-illustration");

  const rotation = isVertical
    ? '<g transform="matrix(0 1 -1 0 100 0)">'
    : "<g>";

  svg.innerHTML = `
    <defs>
      <linearGradient id="${gradientId}" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stop-color="${color.light}" />
        <stop offset="48%" stop-color="${color.main}" />
        <stop offset="100%" stop-color="${color.dark}" />
      </linearGradient>

      <linearGradient id="${gradientId}-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#47636a" />
        <stop offset="45%" stop-color="${color.glass}" />
        <stop offset="100%" stop-color="#0c191a" />
      </linearGradient>

      <linearGradient id="${gradientId}-shine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".35" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>

      <filter id="${gradientId}-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>

    ${rotation}

      <!-- Ground shadow -->
      <path
        d="M25 17 Q25 10 40 10 H160 Q175 10 175 17
           L187 32 Q192 40 192 50 Q192 60 187 68
           L175 83 Q175 90 160 90 H40 Q25 90 25 83
           L13 68 Q8 60 8 50 Q8 40 13 32 Z"
        fill="#000000"
        opacity=".42"
        filter="url(#${gradientId}-shadow)"
        transform="translate(0 3)"
      />

      <!-- Four tyres -->
      <g fill="#101615" stroke="#46514a" stroke-width="1.5">
        <rect x="39" y="2" width="29" height="13" rx="5" />
        <rect x="132" y="2" width="29" height="13" rx="5" />
        <rect x="39" y="85" width="29" height="13" rx="5" />
        <rect x="132" y="85" width="29" height="13" rx="5" />
      </g>

      <!-- Alloy wheel details -->
      <g fill="#78877e" stroke="#b4c0b5" stroke-width="1">
        <rect x="48" y="5" width="11" height="7" rx="3" />
        <rect x="141" y="5" width="11" height="7" rx="3" />
        <rect x="48" y="88" width="11" height="7" rx="3" />
        <rect x="141" y="88" width="11" height="7" rx="3" />
      </g>

      <!-- Main car body -->
      <path
        d="M30 19
           Q30 12 42 12
           H158
           Q170 12 170 19
           L182 33
           Q187 40 187 50
           Q187 60 182 67
           L170 81
           Q170 88 158 88
           H42
           Q30 88 30 81
           L18 67
           Q13 60 13 50
           Q13 40 18 33 Z"
        fill="url(#${gradientId})"
        stroke="${color.dark}"
        stroke-width="2"
      />

      <!-- Body highlight -->
      <path
        d="M31 21 Q34 15 44 15 H156 Q166 15 169 21"
        fill="none"
        stroke="url(#${gradientId}-shine)"
        stroke-width="3"
        stroke-linecap="round"
      />

      <!-- Front hood -->
      <path
        d="M34 22 Q38 18 48 18 H152 Q162 18 166 22
           L171 34 Q173 39 165 40 H35 Q27 39 29 34 Z"
        fill="${color.light}"
        opacity=".27"
      />

      <!-- Front windshield -->
      <path
        d="M48 26 Q52 22 62 22 H138 Q148 22 152 26
           L159 38 Q161 43 153 44 H47 Q39 43 41 38 Z"
        fill="url(#${gradientId}-glass)"
        stroke="#b9d5d0"
        stroke-opacity=".3"
        stroke-width="1.5"
      />

      <!-- Windshield reflection -->
      <path
        d="M55 27 H94 L82 39 H47 Z"
        fill="#ffffff"
        opacity=".12"
      />

      <!-- Roof -->
      <path
        d="M48 47 Q49 44 57 44 H143 Q151 44 152 47
           L150 62 Q149 65 142 65 H58 Q51 65 50 62 Z"
        fill="${color.main}"
        stroke="${color.dark}"
        stroke-opacity=".65"
        stroke-width="1"
      />

      <!-- Roof highlight -->
      <path
        d="M57 48 H143"
        stroke="#ffffff"
        stroke-opacity=".18"
        stroke-width="1.5"
        stroke-linecap="round"
      />

      <!-- Rear windshield -->
      <path
        d="M41 68 Q39 61 47 60 H153 Q161 61 159 68
           L152 78 Q148 82 138 82 H62 Q52 82 48 78 Z"
        fill="url(#${gradientId}-glass)"
        stroke="#b9d5d0"
        stroke-opacity=".3"
        stroke-width="1.5"
      />

      <!-- Rear glass reflection -->
      <path
        d="M52 64 H92 L80 77 H45 Z"
        fill="#ffffff"
        opacity=".1"
      />

      <!-- Side mirrors -->
      <g fill="${color.dark}" stroke="${color.light}" stroke-width="1">
        <path d="M23 35 Q13 30 12 38 L17 44 L27 42 Z" />
        <path d="M177 35 Q187 30 188 38 L183 44 L173 42 Z" />
      </g>

      <!-- Headlights -->
      <g fill="#fff3c1" stroke="#ffffff" stroke-width=".7">
        <rect x="24" y="17" width="18" height="4" rx="2" />
        <rect x="158" y="17" width="18" height="4" rx="2" />
      </g>

      <!-- Tail lights -->
      <g fill="#ff6259" stroke="#ffb0a5" stroke-width=".7">
        <rect x="24" y="79" width="18" height="4" rx="2" />
        <rect x="158" y="79" width="18" height="4" rx="2" />
      </g>

      <!-- Door panel details -->
      <g fill="none" stroke="#ffffff" stroke-opacity=".2" stroke-width="1">
        <path d="M34 44 L30 57" />
        <path d="M166 44 L170 57" />
      </g>

    </g>
  `;

  return svg;
}