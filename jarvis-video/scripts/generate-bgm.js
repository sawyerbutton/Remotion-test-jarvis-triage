/**
 * Generate instrumental BGM using MiniMax Music Generation API
 * NO lyrics — pure instrumental to avoid vocal generation
 */

const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const API_KEY = process.env.MINIMAX_API_KEY;
const API_URL = "https://api.minimax.io/v1/music_generation";
const OUT_DIR = path.join(__dirname, "..", "audio", "bgm");
const PUBLIC_DIR = path.join(__dirname, "..", "public", "audio", "bgm");

const PROMPT =
  "Pure instrumental, no vocals, no singing, no humming. " +
  "Ambient electronic, cinematic background music for a tech product pitch video. " +
  "Warm synth pads, subtle bass pulse, 88 BPM. " +
  "Futuristic but human feel. Minimalist piano accents over evolving textures. " +
  "Professional, confident, forward-looking mood. " +
  "Starts soft and ambient, gradually builds energy, reaches an emotional peak, " +
  "then resolves gently. Think Tycho, Bonobo, or an Apple product film score. " +
  "3 minutes long, seamless loopable ending.";

// Use structure tags WITHOUT lyrical content — just section markers
const STRUCTURE = [
  "[Intro]",
  "(instrumental)",
  "",
  "[Verse]",
  "(instrumental)",
  "",
  "[Build]",
  "(instrumental)",
  "",
  "[Chorus]",
  "(instrumental)",
  "",
  "[Verse 2]",
  "(instrumental)",
  "",
  "[Bridge]",
  "(instrumental)",
  "",
  "[Chorus 2]",
  "(instrumental)",
  "",
  "[Outro]",
  "(instrumental)",
].join("\n");

async function generateBGM() {
  console.log("Generating INSTRUMENTAL BGM (no vocals)...\n");
  console.log(`Prompt: ${PROMPT.slice(0, 100)}...\n`);

  const body = {
    model: "music-2.5",
    prompt: PROMPT,
    lyrics: STRUCTURE,
    audio_setting: {
      sample_rate: 44100,
      bitrate: 256000,
      format: "mp3",
    },
  };

  try {
    console.log("Calling API (this may take 1-2 minutes)...");
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();

    if (result.base_resp && result.base_resp.status_code !== 0) {
      console.error("API Error:", result.base_resp.status_code, result.base_resp.status_msg);
      process.exit(1);
    }

    if (result.data && result.data.audio && result.data.audio.length > 0) {
      const audioBuffer = Buffer.from(result.data.audio, "hex");
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
      const filename = `bgm-instrumental-${timestamp}.mp3`;
      const outPath = path.join(OUT_DIR, filename);
      const pubPath = path.join(PUBLIC_DIR, filename);

      fs.writeFileSync(outPath, audioBuffer);
      fs.copyFileSync(outPath, pubPath);

      const durationSec = result.extra_info?.music_duration
        ? (result.extra_info.music_duration / 1000).toFixed(1)
        : "unknown";

      console.log(`\nBGM saved: ${outPath}`);
      console.log(`  Size: ${(audioBuffer.length / 1024 / 1024).toFixed(2)} MB`);
      console.log(`  Duration: ~${durationSec}s`);
      console.log(`  Copied to: ${pubPath}`);
      console.log(`\nUpdate AudioLayer.tsx BGM filename to: audio/bgm/${filename}`);
      return filename;
    }

    console.log("Unexpected response:", JSON.stringify(result, null, 2).slice(0, 500));
    process.exit(1);
  } catch (err) {
    console.error("Request failed:", err.message);
    process.exit(1);
  }
}

generateBGM();
