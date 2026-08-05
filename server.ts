import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Gestor PDTI/PETI - Ministério da Defesa" });
  });

  // Server-side Gemini endpoint
  app.post("/api/gemini/analyze", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "Chave GEMINI_API_KEY não configurada no ambiente."
        });
      }

      const { prompt, context, task } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      let systemInstruction = "Você é um especialista em Governança de TI do Ministério da Defesa do Brasil, conhecedor profundo do PDTI (Plano Diretor de Tecnologia da Informação) e do PETI (Plano Estratégico de Tecnologia da Informação). Responda em português fluente, objetivo e técnico.";

      if (task === "executive_summary") {
        systemInstruction += " Gere um relatório executivo sucinto para o Comitê de Governança (CG-MD), destacando os principais avanços, riscos críticos, gargalos orçamentários e alinhamento com os Objetivos Estratégicos (OE-TI).";
      } else if (task === "risk_assessment") {
        systemInstruction += " Avalie o risco de execução da iniciativa informada, indicando probabilidade, impacto, sugestão de plano de mitigação e plano de contingência alinhado às diretrizes do MD.";
      } else if (task === "prioritization_help") {
        systemInstruction += " Auxilie na classificação dos 6 critérios do PDTI (Determinação Legal, Alinhamento PEO, Abrangência, Transversalidade, Esforço e Domínio da Necessidade). Proponha notas fundamentadas.";
      }

      const fullPrompt = `${systemInstruction}\n\nContexto dos dados:\n${JSON.stringify(context || {})}\n\nInstrução específica:\n${prompt}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: fullPrompt,
      });

      res.json({ result: response.text });
    } catch (err: any) {
      console.error("Erro na chamada do Gemini API:", err);
      res.status(500).json({ error: err.message || "Erro ao processar análise com IA." });
    }
  });

  // Vite middleware for dev or static server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor rodando na porta ${PORT} (http://0.0.0.0:${PORT})`);
  });
}

startServer().catch((err) => {
  console.error("Falha ao iniciar servidor:", err);
});
