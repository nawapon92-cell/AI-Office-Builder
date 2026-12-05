// Voices & models for episode 10. Voice IDs come from your ElevenLabs Voice Library ("Copy voice ID").
// Thai voices are verified for Thai on eleven_v4 — older models (multilingual_v2) pronounce Thai less clearly.
export const CONFIG = {
  model: 'eleven_v4',
  voices: {
    narrator: process.env.VOICE_NARRATOR || 'W2zHAa9mXG1beuuELFLS', // GarnGluay - Thai Storyteller
    yai: process.env.VOICE_YAI || 'kaCz8AzxvIHdlX86sst4',           // Nareerat - warm Thai female, slowed for the eerie 'grandma' voice
  },
  // keep the voice's own defaults for clarity (stability .5, similarity .75, style 0, speed 1.0)
  narratorSettings: { stability: 0.5, similarity_boost: 0.75, style: 0, speed: 1.0 },
  yaiSettings: { stability: 0.4, similarity_boost: 0.75, style: 0, speed: 0.9 },
};
