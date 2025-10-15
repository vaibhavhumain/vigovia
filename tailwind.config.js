export default {
  theme: {
    extend: {},
  },
  corePlugins: {
    preflight: true,
  },
  safelist: [],
  // 👇 Add this line to force RGB instead of OKLCH colors
  future: {
    disableColorOpacityUtilitiesByDefault: true,
  },
};
