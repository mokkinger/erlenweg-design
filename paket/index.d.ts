// Erzeugt aus tokens/. Nicht von Hand aendern.
export type TokenName = "bg" | "surface" | "sunken" | "outline" | "outline-strong" | "text" | "muted" | "disabled" | "accent" | "on-accent" | "accent-container" | "on-container" | "data-solar" | "data-house" | "data-heatpump" | "data-boiler" | "data-pool" | "data-grid" | "ok" | "ok-bg" | "warn" | "warn-bg" | "error" | "error-bg" | "gradient-from" | "gradient-via" | "gradient-to" | "font" | "font-mono" | "font-head" | "w-body" | "w-head" | "lh" | "ls-head" | "radius-s" | "radius-field" | "radius-m" | "radius-card" | "radius-pill" | "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s8" | "s10" | "fs-hero" | "fs-title-l" | "fs-title" | "fs-heading" | "fs-body" | "fs-caption" | "h-l" | "h-m" | "h-s" | "dur-fast" | "dur-base" | "dur-slow" | "ease" | "ease-spring" | "bw" | "line" | "pad-card" | "gap" | "blur" | "w-num" | "w-say" | "fs-kpi" | "stroke" | "tile" | "edge" | "hairline" | "shade" | "glow-1" | "glow-2" | "glow-3";

/** Farben haben je einen Wert für dark und light, alles andere einen. */
export declare const tokens: {
  "color": {
    "bg": {
      "dark": string,
      "light": string
    },
    "surface": {
      "dark": string,
      "light": string
    },
    "sunken": {
      "dark": string,
      "light": string
    },
    "outline": {
      "dark": string,
      "light": string
    },
    "outline-strong": {
      "dark": string,
      "light": string
    },
    "text": {
      "dark": string,
      "light": string
    },
    "muted": {
      "dark": string,
      "light": string
    },
    "disabled": {
      "dark": string,
      "light": string
    },
    "accent": {
      "dark": string,
      "light": string
    },
    "on-accent": {
      "dark": string,
      "light": string
    },
    "accent-container": {
      "dark": string,
      "light": string
    },
    "on-container": {
      "dark": string,
      "light": string
    },
    "data-solar": {
      "dark": string,
      "light": string
    },
    "data-house": {
      "dark": string,
      "light": string
    },
    "data-heatpump": {
      "dark": string,
      "light": string
    },
    "data-boiler": {
      "dark": string,
      "light": string
    },
    "data-pool": {
      "dark": string,
      "light": string
    },
    "data-grid": {
      "dark": string,
      "light": string
    },
    "ok": {
      "dark": string,
      "light": string
    },
    "ok-bg": {
      "dark": string,
      "light": string
    },
    "warn": {
      "dark": string,
      "light": string
    },
    "warn-bg": {
      "dark": string,
      "light": string
    },
    "error": {
      "dark": string,
      "light": string
    },
    "error-bg": {
      "dark": string,
      "light": string
    },
    "gradient-from": {
      "dark": string,
      "light": string
    },
    "gradient-via": {
      "dark": string,
      "light": string
    },
    "gradient-to": {
      "dark": string,
      "light": string
    }
  },
  "font": {
    "font": string,
    "font-mono": string,
    "font-head": string,
    "w-body": string,
    "w-head": string,
    "lh": string,
    "ls-head": string
  },
  "radius": {
    "radius-s": string,
    "radius-field": string,
    "radius-m": string,
    "radius-card": string,
    "radius-pill": string
  },
  "space": {
    "s1": string,
    "s2": string,
    "s3": string,
    "s4": string,
    "s5": string,
    "s6": string,
    "s8": string,
    "s10": string
  },
  "size": {
    "fs-hero": string,
    "fs-title-l": string,
    "fs-title": string,
    "fs-heading": string,
    "fs-body": string,
    "fs-caption": string,
    "h-l": string,
    "h-m": string,
    "h-s": string
  },
  "motion": {
    "dur-fast": string,
    "dur-base": string,
    "dur-slow": string,
    "ease": string,
    "ease-spring": string
  },
  "shape": {
    "bw": string,
    "line": string,
    "pad-card": string,
    "gap": string,
    "blur": string,
    "w-num": string,
    "w-say": string,
    "fs-kpi": string,
    "stroke": string
  },
  "glass": {
    "tile": {
      "dark": string,
      "light": string
    },
    "edge": {
      "dark": string,
      "light": string
    },
    "hairline": {
      "dark": string,
      "light": string
    },
    "shade": {
      "dark": string,
      "light": string
    },
    "glow-1": {
      "dark": string,
      "light": string
    },
    "glow-2": {
      "dark": string,
      "light": string
    },
    "glow-3": {
      "dark": string,
      "light": string
    }
  }
};

/** cssVar("accent") ergibt "var(--accent)" und folgt damit dem Modus. */
export declare const cssVar: (name: TokenName) => string;
