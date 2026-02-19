import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadNotoSansSC } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

// Load fonts — these block rendering until ready
const { fontFamily: interFamily } = loadInter("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

const { fontFamily: notoSansSCFamily } = loadNotoSansSC("normal", {
  weights: ["400", "700"],
  ignoreTooManyRequestsWarning: true,
});

const { fontFamily: jetBrainsMonoFamily } = loadJetBrainsMono("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const fontFamilies = {
  inter: interFamily,
  notoSansSC: notoSansSCFamily,
  jetBrainsMono: jetBrainsMonoFamily,
  title: `${interFamily}, ${notoSansSCFamily}, sans-serif`,
  body: `${interFamily}, ${notoSansSCFamily}, sans-serif`,
  mono: `${jetBrainsMonoFamily}, monospace`,
};
