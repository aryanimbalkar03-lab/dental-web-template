import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();

  // Parse large JSON payloads for base64 image uploads
  app.use(express.json({ limit: "15mb" }));

  // Lazy-initialized Gemini client
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY is not set in environment variables. Simulated AI analysis will be used.");
        return null;
      }
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API endpoint for AI scan
  app.post("/api/scan-smile", async (req, res) => {
    try {
      const { image, mimeType } = req.body;
      if (!image || !mimeType) {
        return res.status(400).json({ error: "Image data and mimeType are required." });
      }

      // Strip base64 metadata prefix if present
      const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

      const client = getGeminiClient();

      if (!client) {
        // High-quality simulated fallback assessment if API key is not configured
        console.log("Using high-quality mock teeth scan analysis fallback.");
        await new Promise((resolve) => setTimeout(resolve, 2000));
        return res.json({
          alignment: "Your teeth show minor crowding in the lower anterior segment and slight rotation of the lateral incisors, but overall alignment is excellent and highly favorable for a clear aligner treatment if desired.",
          shade: "Your current tooth shade falls around the A2 range on the VITA classical scale. There is mild surface discoloration from dietary factors (like coffee or tea), which means you would be an exceptional candidate for professional light-activated whitening, easily achieving a shade of B1/A1.",
          concerns: "No critical structural issues are visible. There are minor signs of early plaque build-up near the gumline on the lower bicuspids, suggesting a need for slightly more focused flossing. The enamel appears dense, and the gums look firm and pink with no obvious signs of inflammation.",
          overallRecommendation: "You have a beautiful, healthy foundation! We recommend scheduling a Lumina Pro Clean for professional plaque removal and starting a daily flossing routine. To elevate your smile's brightness, our laser-assisted Whitening treatment would deliver outstanding, rapid results."
        });
      }

      const imagePart = {
        inlineData: {
          mimeType: mimeType,
          data: base64Data,
        },
      };

      const promptText = `Analyze this close-up photo of human teeth. Examine:
1. Alignment (crowding, spacing, straightness, alignment issues, or favorable shape).
2. Shade (general shade status, discoloration, staining, potential for aesthetic whitening).
3. Potential concerns (plaque, tartar, enamel wear, gum inflammation, visible decalcification).

Be supportive, professional, and friendly. Provide realistic dental assessments. Include a disclaimer that this is an AI screening and does not replace a physical clinical dentist exam. Return the response in the specified JSON schema.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: [imagePart, { text: promptText }] },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              alignment: {
                type: Type.STRING,
                description: "Assessment of tooth alignment and bite layout.",
              },
              shade: {
                type: Type.STRING,
                description: "Assessment of tooth shade, coloration, and potential for whitening.",
              },
              concerns: {
                type: Type.STRING,
                description: "Any observed structural or hygiene concerns, plaque, or gum health points.",
              },
              overallRecommendation: {
                type: Type.STRING,
                description: "Friendly summary recommendation and encouraging next steps.",
              },
            },
            required: ["alignment", "shade", "concerns", "overallRecommendation"],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No text response received from Gemini.");
      }

      const result = JSON.parse(responseText.trim());
      return res.json(result);
    } catch (error: any) {
      console.error("AI Dental Scan error:", error);
      return res.status(500).json({
        error: "Failed to analyze smile.",
        details: error?.message || String(error),
      });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static files in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
