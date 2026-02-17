const axios = require("axios");
const { EventEmitter } = require("events");

class ElevenLabsTTSService extends EventEmitter {
  constructor() {
    super();

    if (!process.env.ELEVENLABS_API_KEY) {
      throw new Error("ELEVENLABS_API_KEY missing");
    }

    this.apiKey = process.env.ELEVENLABS_API_KEY;
    this.voiceId = process.env.ELEVENLABS_VOICE_ID;
  }

  async synthesizeAndSend({ text, ws, streamSid }) {
    try {
      const response = await axios({
        method: "POST",
        url: `https://api.elevenlabs.io/v1/text-to-speech/${this.voiceId}/stream`,
        headers: {
          "xi-api-key": this.apiKey,
          "Content-Type": "application/json",
          "Accept": "audio/mpeg"
        },
        data: {
          text,
          model_id: "eleven_monolingual_v1",
          voice_settings: {
            stability: 0.6,
            similarity_boost: 0.7
          }
        },
        responseType: "stream"
      });

      response.data.on("data", (chunk) => {
        if (ws.readyState !== ws.OPEN) return;

        const payload = chunk.toString("base64");

        ws.send(JSON.stringify({
          event: "media",
          streamSid,
          media: { payload }
        }));
      });

    } catch (error) {
      console.error("❌ ElevenLabs TTS error:", error.message);
      this.emit("error", error);
    }
  }
}

module.exports = ElevenLabsTTSService;
