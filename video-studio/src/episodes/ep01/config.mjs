// Voices & models for episode 1. Voice IDs come from your ElevenLabs Voice Library ("Copy voice ID").
export const CONFIG = {
  model: 'eleven_multilingual_v2',
  voices: {
    narrator: process.env.VOICE_NARRATOR || 'JBFqnCBsd6RMkjVDRZzb', // calm storyteller (change to a Thai voice you like)
    yai: process.env.VOICE_YAI || 'XB0fDUnXU5powFXDhCwa',           // used for the voice that imitates grandma
  },
  narratorSettings: { stability: 0.5, style: 0.3, speed: 0.95 },
  yaiSettings: { stability: 0.3, style: 0.6, speed: 0.85 },
};
