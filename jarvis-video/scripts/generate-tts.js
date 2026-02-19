/**
 * Generate TTS voiceover using MiniMax T2A API
 * All segments use IDENTICAL voice settings for consistent timbre.
 *
 * Usage:
 *   node scripts/generate-tts.js              # Generate all segments
 *   node scripts/generate-tts.js --scene scene-01  # Generate one scene
 */

const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const API_KEY = process.env.MINIMAX_API_KEY;
const API_URL = "https://api.minimax.io/v1/t2a_v2";
const VOICE_SCRIPT = require("../src/data/voiceover-script.json");
const OUT_DIR = path.join(__dirname, "..", "audio", "tts");
const PUBLIC_DIR = path.join(__dirname, "..", "public", "audio", "tts");

// UNIFORM voice settings — identical for ALL segments to ensure consistent timbre
const VOICE_SETTING = {
  voice_id: "male-qn-jingying",
  speed: 1.0,
  pitch: 0,
};

async function callTTS(text) {
  const body = {
    model: "speech-02-hd",
    text: text,
    stream: false,
    voice_setting: VOICE_SETTING,
    audio_setting: {
      sample_rate: 44100,
      bitrate: 256000,
      format: "mp3",
    },
  };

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
    throw new Error(`API Error ${result.base_resp.status_code}: ${result.base_resp.status_msg}`);
  }

  if (result.data && result.data.audio) {
    return Buffer.from(result.data.audio, "hex");
  }

  throw new Error(`Unexpected response: ${JSON.stringify(result).slice(0, 200)}`);
}

async function generateScene(sceneId) {
  const scene = VOICE_SCRIPT.scenes.find((s) => s.sceneId === sceneId);
  if (!scene) {
    console.error(`Scene not found: ${sceneId}`);
    console.log("Available:", VOICE_SCRIPT.scenes.map((s) => s.sceneId).join(", "));
    process.exit(1);
  }

  console.log(`\n--- ${scene.sceneTitle} (${scene.effectiveDuration}) ---\n`);

  for (const seg of scene.segments) {
    if (!seg.narration || seg.narration.trim() === "") {
      console.log(`  [${seg.segmentId}] (silence — skipping)`);
      continue;
    }

    const outPath = path.join(OUT_DIR, `${seg.segmentId}.mp3`);
    const pubPath = path.join(PUBLIC_DIR, `${seg.segmentId}.mp3`);

    // Skip if already generated
    if (fs.existsSync(outPath)) {
      console.log(`  [${seg.segmentId}] already exists — skipping`);
      continue;
    }

    console.log(`  [${seg.segmentId}] "${seg.narration.slice(0, 50)}..."`);

    try {
      const audioBuffer = await callTTS(seg.narration);
      fs.writeFileSync(outPath, audioBuffer);
      fs.copyFileSync(outPath, pubPath);
      const sizeMB = (audioBuffer.length / 1024 / 1024).toFixed(2);
      console.log(`    Saved (${sizeMB} MB)`);
    } catch (err) {
      console.error(`    ERROR: ${err.message}`);
    }

    // Delay to avoid rate limits (MiniMax RPM limit)
    await new Promise((r) => setTimeout(r, 3000));
  }
}

async function generateAll() {
  console.log("Generating TTS for all scenes (UNIFORM voice settings)...");
  console.log(`  Voice: ${VOICE_SETTING.voice_id}, Speed: ${VOICE_SETTING.speed}, Pitch: ${VOICE_SETTING.pitch}\n`);

  for (const scene of VOICE_SCRIPT.scenes) {
    await generateScene(scene.sceneId);
  }
  console.log("\nDone! All audio files in:", OUT_DIR);
}

// Parse CLI args
const args = process.argv.slice(2);
if (args.includes("--scene")) {
  const sceneIdx = args.indexOf("--scene");
  generateScene(args[sceneIdx + 1]);
} else {
  generateAll();
}
