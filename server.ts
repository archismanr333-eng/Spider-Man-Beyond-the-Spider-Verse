import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const PORT = 3000;
const isProd = process.env.NODE_ENV === "production";

// Safe Lazy-init for GoogleGenAI to prevent crash if key is temporarily missing
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is not defined in the secrets panel or .env. Using mock backup behavior.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API router / Endpoint Proxy for Spider-Variant Generator
  app.post("/api/generate-variant", async (req, res) => {
    try {
      const { powerType, accentColor, accessory, personality, customPrompt } = req.body;

      // Log parameters for debugging
      console.log("Generating Spider Variant with parameters:", {
        powerType,
        accentColor,
        accessory,
        personality,
        customPromptLength: customPrompt?.length || 0,
      });

      // Quick fallback data block if API Key is completely missing or unusable
      if (!process.env.GEMINI_API_KEY) {
        // Return a high-quality stylized fake response to ensure app stays 100% operational
        const fallbackNames = ["The Cyber Crimson", "Vaporwave Webbed", "Mecha Spider of Retro-Brooklyn", "The Mystic Weaver"];
        const selectName = fallbackNames[Math.floor(Math.random() * fallbackNames.length)];
        const mockEarth = `Earth-${Math.floor(Math.random() * 9000) + 100};`;
        return res.json({
          spiderName: selectName,
          earthDesignation: mockEarth,
          originStory: `Bitten by a glowing quantum-charged synthetic spider during a neon hackathon, they protect their dimension with style. [Live Gemini API is currently in sandbox mode, showing premium offline variant]`,
          signatureAbility: `Overclocked ${powerType || 'kinetic'} cybernetic threads and neon flares.`,
          suitTheme: `Slick armor with high-contrast ${accentColor || 'crimson'} streaks and a stylized ${accessory || 'visor'} gear setup.`,
          keyAllies: ["Miles Morales", "Spider-Punk", "Gwen Stacy"],
          archNemesis: "The Spot (Glitched Projection)",
          stats: {
            acrobatics: 92,
            combat: 85,
            tech: 95,
            stealth: 78,
            multiverseSync: 88
          },
          comicCardPrompt: "A high-angle graphic comic cover featuring a glowing neon Spider-hero leaping over a glitching Manhattan cityscape, drenched in rain-slicked dark reflections."
        });
      }

      const ai = getAiClient();
      const userPromptText = `
        Create a customized Spider-Verse superhero variant based on these user choices:
        - Primary Power Source: ${powerType || "Classic Radioactive"}
        - Uniform Accent Aesthetic: ${accentColor || "Electric Crimson"}
        - Iconic Street Accessory: ${accessory || "Slick Hoodie"}
        - Core Personality/Vibe: ${personality || "Rebellious & Humorous"}
        - User Custom Persona Backstory Prompt: ${customPrompt || "No custom backstory specified."}

        Make the output incredibly rich, matching the cinematic style of Daniel Pemberton's score, Phil Lord & Chris Miller's screenplays, and the beautiful multi-threaded visual look. The variant should feel like they could walk right into a scene beside Miles, Gwen, and Hobie.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPromptText,
        config: {
          systemInstruction: "You are the premium creative lead and character director for Marvel and Sony's SPIDER-MAN: BEYOND THE SPIDER-VERSE. Your objective is to formulate a gorgeous, highly creative, movie-grade Spider-Man character sheets. Ensure the tone is cinematic and comic-centric. Always return valid structured JSON matching the requested schema exactly.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              spiderName: {
                type: Type.STRING,
                description: "The official superhero identity name, e.g., 'Aerosol Arachnid' or 'The Crimson Synth'"
              },
              earthDesignation: {
                type: Type.STRING,
                description: "The multiversal earth code, e.g., 'Earth-9842'"
              },
              originStory: {
                type: Type.STRING,
                description: "Emotional, high-stakes 3-sentence origin story explaining how they got bit or suited up."
              },
              signatureAbility: {
                type: Type.STRING,
                description: "Detailed description of their unique multiversal specialty power, synced with their color/weaponry."
              },
              suitTheme: {
                type: Type.STRING,
                description: "Design description of their superhero suit, textures, gadgets, and wearable items."
              },
              keyAllies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Choose 3 existing Spider-Verse allies (e.g. Gwen, Miles, Spider-Ham, Hobie)."
              },
              archNemesis: {
                type: Type.STRING,
                description: "A cool customized rogue variant or nemesis tailored to their theme."
              },
              stats: {
                type: Type.OBJECT,
                properties: {
                  acrobatics: { type: Type.INTEGER, description: "Scale of 1-100" },
                  combat: { type: Type.INTEGER, description: "Scale of 1-100" },
                  tech: { type: Type.INTEGER, description: "Scale of 1-100" },
                  stealth: { type: Type.INTEGER, description: "Scale of 1-100" },
                  multiverseSync: { type: Type.INTEGER, description: "Scale of 1-100" }
                },
                required: ["acrobatics", "combat", "tech", "stealth", "multiverseSync"]
              },
              comicCardPrompt: {
                type: Type.STRING,
                description: "Visual staging layout description representing them leaping across their portal and universe."
              }
            },
            required: [
              "spiderName",
              "earthDesignation",
              "originStory",
              "signatureAbility",
              "suitTheme",
              "keyAllies",
              "archNemesis",
              "stats",
              "comicCardPrompt"
            ]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from Gemini server");
      }

      const generatedData = JSON.parse(responseText.trim());
      res.json(generatedData);
    } catch (error: any) {
      console.error("Gemini Generation Error:", error);
      res.status(500).json({
        error: "Critical system disruption in Multiverse Sync Reactor",
        message: error.message || String(error),
      });
    }
  });

  // Serve static assets in production, hook up Vite in development
  if (!isProd) {
    console.log("🔧 Starting development server with Vite middleware mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("🚀 Starting production server. Serving static files from disk...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`📡 Beyond the Spider-Verse server running securely on http://localhost:${PORT}`);
  });
}

startServer();
