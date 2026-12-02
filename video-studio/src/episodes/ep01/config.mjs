// Voices & models for episode 1. Voice IDs come from your ElevenLabs Voice Library ("Copy voice ID").
export const CONFIG = {
  model: 'eleven_multilingual_v2',
  voices: {
    narrator: process.env.VOICE_NARRATOR || 'wwlSjZ6z5ZVMXPlwGV6Q', // Pikiir - calm Thai storyteller for horror
    yai: process.env.VOICE_YAI || 'kaCz8AzxvIHdlX86sst4',      // Nareerat - warm Thai female, slowed for the eerie 'grandma' voice
  },
  narratorSettings: { stability: 0.5, style: 0.3, speed: 0.92 },
  yaiSettings: { stability: 0.3, style: 0.6, speed: 0.85 },
};
