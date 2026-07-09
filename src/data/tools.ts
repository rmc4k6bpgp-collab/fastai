import type { Tool } from '../types';

export const SEED_TOOLS: Tool[] = [
  { id: 'chatgpt', name: 'ChatGPT', category: 'chat', pricing: 'freemium', url: 'https://chatgpt.com', description: 'OpenAI conversational assistant for writing, coding, and answers.', tags: ['gpt', 'openai', 'assistant'], featured: true },
  { id: 'claude', name: 'Claude', category: 'chat', pricing: 'freemium', url: 'https://claude.ai', description: 'Anthropic AI assistant focused on careful reasoning and writing.', tags: ['anthropic', 'assistant'], featured: true },
  { id: 'gemini', name: 'Gemini', category: 'chat', pricing: 'freemium', url: 'https://gemini.google.com', description: 'Google multimodal assistant integrated across Google products.', tags: ['google', 'assistant'] },
  { id: 'grok', name: 'Grok', category: 'chat', pricing: 'freemium', url: 'https://x.ai', description: 'xAI conversational assistant available on X.', tags: ['xai', 'assistant'] },
  { id: 'le-chat', name: 'Le Chat', category: 'chat', pricing: 'freemium', url: 'https://chat.mistral.ai', description: 'Mistral fast conversational assistant.', tags: ['mistral'] },
  { id: 'character-ai', name: 'Character.AI', category: 'chat', pricing: 'freemium', url: 'https://character.ai', description: 'Chat with AI characters and personas.', tags: ['characters', 'roleplay'] },
  { id: 'deepseek', name: 'DeepSeek', category: 'chat', pricing: 'freemium', url: 'https://chat.deepseek.com', description: 'DeepSeek reasoning chat assistant.', tags: ['deepseek', 'reasoning'] },

  { id: 'midjourney', name: 'Midjourney', category: 'image', pricing: 'paid', url: 'https://midjourney.com', description: 'High-quality AI image generation from text prompts.', tags: ['diffusion', 'art'], featured: true },
  { id: 'dall-e', name: 'DALL·E 3', category: 'image', pricing: 'freemium', url: 'https://openai.com/dall-e-3', description: 'OpenAI text-to-image generator.', tags: ['openai', 'diffusion'] },
  { id: 'stable-diffusion', name: 'Stable Diffusion', category: 'image', pricing: 'freemium', url: 'https://stability.ai', description: 'Open image diffusion models for local and cloud use.', tags: ['diffusion', 'open'] },
  { id: 'firefly', name: 'Adobe Firefly', category: 'image', pricing: 'freemium', url: 'https://firefly.adobe.com', description: 'Adobe commercial-safe generative imagery.', tags: ['adobe'] },
  { id: 'leonardo', name: 'Leonardo.Ai', category: 'image', pricing: 'freemium', url: 'https://leonardo.ai', description: 'Game-art focused image generation and assets.', tags: ['game-art'] },
  { id: 'ideogram', name: 'Ideogram', category: 'image', pricing: 'freemium', url: 'https://ideogram.ai', description: 'Image generation strong at rendering text.', tags: ['typography'] },
  { id: 'flux', name: 'FLUX', category: 'image', pricing: 'freemium', url: 'https://blackforestlabs.ai', description: 'High-fidelity image generation by Black Forest Labs.', tags: ['diffusion'] },

  { id: 'runway', name: 'Runway', category: 'video', pricing: 'freemium', url: 'https://runwayml.com', description: 'AI video generation and editing toolkit.', tags: ['video', 'editing'], featured: true },
  { id: 'sora', name: 'Sora', category: 'video', pricing: 'paid', url: 'https://openai.com/sora', description: 'OpenAI text-to-video model.', tags: ['openai', 'video'] },
  { id: 'pika', name: 'Pika', category: 'video', pricing: 'freemium', url: 'https://pika.art', description: 'Short AI video clips from text or images.', tags: ['video'] },
  { id: 'luma', name: 'Luma Dream Machine', category: 'video', pricing: 'freemium', url: 'https://lumalabs.ai/dream-machine', description: 'Realistic text-to-video generation.', tags: ['video'] },
  { id: 'synthesia', name: 'Synthesia', category: 'video', pricing: 'freemium', url: 'https://synthesia.io', description: 'AI avatar videos for training and marketing.', tags: ['avatar'] },
  { id: 'heygen', name: 'HeyGen', category: 'video', pricing: 'freemium', url: 'https://heygen.com', description: 'AI avatar and voice video creation.', tags: ['avatar'] },

  { id: 'suno', name: 'Suno', category: 'audio', pricing: 'freemium', url: 'https://suno.com', description: 'Generate full songs from a text prompt.', tags: ['music'], featured: true },
  { id: 'elevenlabs', name: 'ElevenLabs', category: 'audio', pricing: 'freemium', url: 'https://elevenlabs.io', description: 'Realistic AI voice and speech synthesis.', tags: ['tts', 'voice'] },
  { id: 'udio', name: 'Udio', category: 'audio', pricing: 'freemium', url: 'https://udio.com', description: 'AI music generation across genres.', tags: ['music'] },
  { id: 'murf', name: 'Murf', category: 'audio', pricing: 'freemium', url: 'https://murf.ai', description: 'AI voiceover studio for narration.', tags: ['tts'] },
  { id: 'descript', name: 'Descript', category: 'audio', pricing: 'freemium', url: 'https://descript.com', description: 'Edit audio and video by editing text.', tags: ['editing', 'podcast'] },

  { id: 'grammarly', name: 'Grammarly', category: 'writing', pricing: 'freemium', url: 'https://grammarly.com', description: 'AI writing assistance for grammar and tone.', tags: ['proofreading'] },
  { id: 'jasper', name: 'Jasper', category: 'writing', pricing: 'paid', url: 'https://jasper.ai', description: 'AI copywriting for marketing teams.', tags: ['marketing'] },
  { id: 'copy-ai', name: 'Copy.ai', category: 'writing', pricing: 'freemium', url: 'https://copy.ai', description: 'AI content generation for marketing.', tags: ['marketing'] },
  { id: 'quillbot', name: 'QuillBot', category: 'writing', pricing: 'freemium', url: 'https://quillbot.com', description: 'Paraphrasing and summarizing assistant.', tags: ['paraphrase'] },
  { id: 'wordtune', name: 'Wordtune', category: 'writing', pricing: 'freemium', url: 'https://wordtune.com', description: 'Rewrite and refine sentences.', tags: ['rewrite'] },

  { id: 'github-copilot', name: 'GitHub Copilot', category: 'coding', pricing: 'freemium', url: 'https://github.com/features/copilot', description: 'AI pair programmer inside your editor.', tags: ['autocomplete'], featured: true },
  { id: 'cursor', name: 'Cursor', category: 'coding', pricing: 'freemium', url: 'https://cursor.com', description: 'AI-first code editor with chat and edits.', tags: ['editor'] },
  { id: 'codeium', name: 'Codeium', category: 'coding', pricing: 'free', url: 'https://codeium.com', description: 'Free AI autocomplete and chat for many IDEs.', tags: ['autocomplete'] },
  { id: 'tabnine', name: 'Tabnine', category: 'coding', pricing: 'freemium', url: 'https://tabnine.com', description: 'Privacy-focused AI code completion.', tags: ['autocomplete'] },
  { id: 'replit', name: 'Replit', category: 'coding', pricing: 'freemium', url: 'https://replit.com', description: 'Collaborative IDE with an AI agent.', tags: ['ide'] },
  { id: 'v0', name: 'v0', category: 'coding', pricing: 'freemium', url: 'https://v0.dev', description: 'Generate React UI from prompts.', tags: ['ui', 'react'] },
  { id: 'cody', name: 'Sourcegraph Cody', category: 'coding', pricing: 'freemium', url: 'https://sourcegraph.com/cody', description: 'AI coding assistant that knows your codebase.', tags: ['search'] },
  { id: 'bolt', name: 'Bolt', category: 'coding', pricing: 'freemium', url: 'https://bolt.new', description: 'Build and ship full-stack apps from a prompt.', tags: ['fullstack'] },

  { id: 'notion-ai', name: 'Notion AI', category: 'productivity', pricing: 'freemium', url: 'https://notion.so/product/ai', description: 'AI writing and summaries inside Notion.', tags: ['notes'] },
  { id: 'gamma', name: 'Gamma', category: 'productivity', pricing: 'freemium', url: 'https://gamma.app', description: 'Generate presentations, docs, and sites.', tags: ['slides'] },
  { id: 'otter', name: 'Otter.ai', category: 'productivity', pricing: 'freemium', url: 'https://otter.ai', description: 'AI meeting notes and transcription.', tags: ['transcription'] },
  { id: 'motion', name: 'Motion', category: 'productivity', pricing: 'paid', url: 'https://usemotion.com', description: 'AI calendar and task scheduling.', tags: ['scheduling'] },

  { id: 'perplexity', name: 'Perplexity', category: 'research', pricing: 'freemium', url: 'https://perplexity.ai', description: 'AI answer engine with cited sources.', tags: ['search'], featured: true },
  { id: 'consensus', name: 'Consensus', category: 'research', pricing: 'freemium', url: 'https://consensus.app', description: 'Search science with AI-summarized papers.', tags: ['science'] },
  { id: 'elicit', name: 'Elicit', category: 'research', pricing: 'freemium', url: 'https://elicit.com', description: 'AI literature review for research.', tags: ['science'] },
  { id: 'you-com', name: 'You.com', category: 'research', pricing: 'freemium', url: 'https://you.com', description: 'AI search assistant with modes.', tags: ['search'] },
  { id: 'phind', name: 'Phind', category: 'research', pricing: 'freemium', url: 'https://phind.com', description: 'AI search for developers.', tags: ['dev-search'] },

  { id: 'figma', name: 'Figma', category: 'design', pricing: 'freemium', url: 'https://figma.com', description: 'Collaborative design with AI features.', tags: ['prototyping'] },
  { id: 'canva', name: 'Canva', category: 'design', pricing: 'freemium', url: 'https://canva.com', description: 'Design tool with an AI Magic Studio.', tags: ['graphics'] },
  { id: 'framer', name: 'Framer', category: 'design', pricing: 'freemium', url: 'https://framer.com', description: 'Website builder with AI generation.', tags: ['websites'] },
  { id: 'uizard', name: 'Uizard', category: 'design', pricing: 'freemium', url: 'https://uizard.io', description: 'Turn sketches and prompts into designs.', tags: ['mockups'] },

  { id: 'julius', name: 'Julius AI', category: 'data', pricing: 'freemium', url: 'https://julius.ai', description: 'Chat with your data and get analysis.', tags: ['analysis'], featured: true },
  { id: 'akkio', name: 'Akkio', category: 'data', pricing: 'freemium', url: 'https://akkio.com', description: 'Predictive AI for business data.', tags: ['prediction'] },
  { id: 'rows', name: 'Rows', category: 'data', pricing: 'freemium', url: 'https://rows.com', description: 'Spreadsheet with AI analysis.', tags: ['spreadsheet'] },
  { id: 'tableau-pulse', name: 'Tableau Pulse', category: 'data', pricing: 'paid', url: 'https://tableau.com', description: 'AI insights on top of Tableau analytics.', tags: ['bi'] },
];
