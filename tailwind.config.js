/** @type {import('tailwindcss').Config} */
const spacingValues = {};
for (let i = 10; i <= 200; i += 10) {
  spacingValues[i] = `${i}px`; // Or use rem, e.g., `${i / 4}rem`
}
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      spacing: spacingValues,
      fontFamily: {
        mashan: ["MaShanZheng", "System"],
      },
      colors: {
        // Base layers
        bgColor: '#0a0a0a',        // Near-black for OLED efficiency
        surface: '#141414',        // Primary surface (cards, panels)
        surfaceElevated: '#1a1a1a', // Elevated components (modals, dropdowns)
        ButtonText:"#0d1e4d",
        // Brand colors
        primary: '#041133',        // Vibrant violet (better contrast than #8b5cf6)
        primaryHover: '#6d28d9',   // Darker violet for interactions
        primaryMuted: '#5b21b6',   // Subtle violet for backgrounds

        // Accent colors
        accent: '#0ea5e9',         // Electric blue (clearer than #38bdf8)
        accentGlow: '#06b6d4',     // Cyan for data visualization
        accentDim: '#0284c7',      // Muted blue for secondary actions

        // Status colors
        success: '#10b981',        // Emerald green (better visibility)
        successDim: '#059669',     // Darker success state
        warning: '#f59e0b',        // Amber (more saturated)
        warningDim: '#d97706',     // Darker warning
        danger: '#ef4444',         // Bright red (higher contrast)
        dangerDim: '#dc2626',      // Darker danger state

        // Data visualization
        dataBlue: '#3b82f6',       // For graphs/charts
        dataGreen: '#22c55e',      // Secondary data
        dataPurple: '#a855f7',     // Tertiary data
        dataOrange: '#fb923c',     // Quaternary data

        // Text hierarchy
        textPrimary: '#f8fafc',    // Almost white for main content
        textSecondary: '#cbd5e1',  // Lighter grey for secondary text
        textMuted: '#94a3b8',      // Muted grey for labels
        textDim: '#64748b',        // Dim text for timestamps

        // Borders & dividers
        border: '#27272a',         // Subtle borders
        borderLight: '#3f3f46',    // Elevated borders
        divider: '#1e1e1e',        // Section dividers

        // Interactive states
        hover: '#18181b',          // Hover backgrounds
        active: '#27272a',         // Active/pressed state
        focus: '#7c3aed40',        // Focus rings (40% opacity)

        // Special states
        offline: '#71717a',        // Grey for offline devices
        connecting: '#a78bfa',     // Light purple for connecting state
        overlay: '#00000099',      // Modal overlays (60% opacity)
        gray:'#666'
      }
    },
  },
  plugins: [],
}
