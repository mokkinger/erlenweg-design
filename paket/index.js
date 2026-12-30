// Erzeugt aus tokens/. Nicht von Hand aendern.
export const tokens = {
  "color": {
    "bg": {
      "dark": "#0B0C11",
      "light": "#F5F6FC"
    },
    "surface": {
      "dark": "#1E2029",
      "light": "#FFFFFF"
    },
    "sunken": {
      "dark": "#272A37",
      "light": "#ECEEF5"
    },
    "outline": {
      "dark": "#363A4A",
      "light": "#DADDE8"
    },
    "outline-strong": {
      "dark": "#4A4F63",
      "light": "#B9BECF"
    },
    "text": {
      "dark": "#ECECF1",
      "light": "#14161F"
    },
    "muted": {
      "dark": "#A9AEBF",
      "light": "#565C70"
    },
    "disabled": {
      "dark": "#6B7080",
      "light": "#9499A8"
    },
    "accent": {
      "dark": "#7DA8FF",
      "light": "#1B5CE0"
    },
    "on-accent": {
      "dark": "#0B0C11",
      "light": "#FFFFFF"
    },
    "accent-container": {
      "dark": "#27407A",
      "light": "#DCE7FF"
    },
    "on-container": {
      "dark": "#C6DAFF",
      "light": "#123A8C"
    },
    "data-solar": {
      "dark": "#5CCBFF",
      "light": "#0A7FBC"
    },
    "data-house": {
      "dark": "#EEEFF5",
      "light": "#2A2E3D"
    },
    "data-heatpump": {
      "dark": "#9D8CFF",
      "light": "#6F5BE0"
    },
    "data-boiler": {
      "dark": "#FF7A8A",
      "light": "#D23A57"
    },
    "data-pool": {
      "dark": "#199E70",
      "light": "#12825B"
    },
    "data-grid": {
      "dark": "#6B7080",
      "light": "#8A8FA0"
    },
    "ok": {
      "dark": "#5FD39A",
      "light": "#117A4B"
    },
    "ok-bg": {
      "dark": "#1B3328",
      "light": "#DDF3E8"
    },
    "warn": {
      "dark": "#FFB38F",
      "light": "#96420F"
    },
    "warn-bg": {
      "dark": "#3A2318",
      "light": "#FCE6DA"
    },
    "error": {
      "dark": "#F2A9A9",
      "light": "#A82929"
    },
    "error-bg": {
      "dark": "#3A1C1F",
      "light": "#FBE3E3"
    },
    "gradient-from": {
      "dark": "#7DA8FF",
      "light": "#1B66FF"
    },
    "gradient-via": {
      "dark": "#A98BFF",
      "light": "#7A45E0"
    },
    "gradient-to": {
      "dark": "#F08AA8",
      "light": "#C93E68"
    }
  },
  "font": {
    "font": "'Google Sans Flex','Google Sans',system-ui,sans-serif",
    "font-mono": "ui-monospace,'SF Mono',Menlo,monospace",
    "font-head": "var(--font)",
    "w-body": "400",
    "w-head": "500",
    "lh": "1.55",
    "ls-head": "-0.018em"
  },
  "radius": {
    "radius-s": "12px",
    "radius-field": "16px",
    "radius-m": "20px",
    "radius-card": "22px",
    "radius-pill": "999px"
  },
  "space": {
    "s1": "4px",
    "s2": "8px",
    "s3": "12px",
    "s4": "16px",
    "s5": "20px",
    "s6": "24px",
    "s8": "32px",
    "s10": "40px"
  },
  "size": {
    "fs-hero": "56px",
    "fs-title-l": "32px",
    "fs-title": "24px",
    "fs-heading": "17px",
    "fs-body": "14px",
    "fs-caption": "12px",
    "h-l": "52px",
    "h-m": "44px",
    "h-s": "36px"
  },
  "motion": {
    "dur-fast": "120ms",
    "dur-base": "220ms",
    "dur-slow": "420ms",
    "ease": "cubic-bezier(.2,0,0,1)",
    "ease-spring": "cubic-bezier(.34,1.45,.5,1)"
  },
  "shape": {
    "bw": "1px",
    "line": "2px",
    "pad-card": "var(--s5)",
    "gap": "var(--s3)",
    "blur": "20px",
    "w-num": "200",
    "w-say": "300",
    "fs-kpi": "38px",
    "stroke": "1.5px"
  },
  "glass": {
    "tile": {
      "dark": "rgba(255,255,255,.05)",
      "light": "rgba(255,255,255,.62)"
    },
    "edge": {
      "dark": "rgba(255,255,255,.14)",
      "light": "rgba(255,255,255,.95)"
    },
    "hairline": {
      "dark": "rgba(255,255,255,.07)",
      "light": "rgba(40,50,110,.08)"
    },
    "shade": {
      "dark": "rgba(0,0,0,.3)",
      "light": "rgba(40,50,110,.09)"
    },
    "glow-1": {
      "dark": "#1D46C9",
      "light": "#C7D8FF"
    },
    "glow-2": {
      "dark": "#6B2FB8",
      "light": "#E7D3FF"
    },
    "glow-3": {
      "dark": "#0E7C86",
      "light": "#CBF2EF"
    }
  }
};

export const cssVar = (name) => `var(--${name})`;
