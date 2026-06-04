import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return ai;
}

// API Routes FIRST
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
  });
});

// Endpoint to generate scripts based on publication topics
app.post("/api/generate-scripts", async (req, res) => {
  try {
    const { companyName, companyArea, selectedPublications, customInstructions } = req.body;

    if (!companyName || !companyArea || !selectedPublications || selectedPublications.length === 0) {
      return res.status(400).json({
        error: "Por favor, preencha o nome da empresa, área de atuação e selecione ao menos uma publicação de referência.",
      });
    }

    const client = getGeminiClient();

    const publicationsSummary = selectedPublications
      .map(
        (p: any, i: number) =>
          `[Publicação ${i + 1}] Título/Assunto: "${p.title}" - Engajamento: ${p.views} visualizações, ${p.comments} comentários. Categoria: ${p.category}`
      )
      .join("\n");

    const prompt = `Você é um Analista de Marketing e Copywriter Sênior especialista em viralização de conteúdo e redes sociais. 
A plataforma "Market Analist" identificou as publicações mais engajadas do mercado e o usuário deseja criar novos roteiros de publicações ou posts de alta performance para a empresa dele baseados nesses temas de maior sucesso.

DADOS DA EMPRESA DO USUÁRIO:
- Nome da Empresa: ${companyName}
- Área de Atuação / Produto: ${companyArea}

TÓPICOS DE MAIOR ENGAJAMENTO NO MERCADO (Use como inspiração ou compare com problemas reais que sua empresa resolve):
${publicationsSummary}

${customInstructions ? `INSTRUÇÕES ADICIONAIS DO USUÁRIO:\n${customInstructions}` : ""}

SUA TAREFA:
Gere 3 ideias de roteiros detalhados e prontos para publicação (Roteiro 1, Roteiro 2, Roteiro 3) adaptando os gatilhos e assuntos das publicações virais de mercado para o produto/serviço da empresa descrita acima.

Cada roteiro deve conter:
1. TÍTULO / GANCHO (Hook atrativo nos primeiros 3 segundos)
2. PROBLEMA (Dor comum relacionada ao assunto)
3. DESENVOLVIMENTO (Como o produto/serviço resolve isso de forma inovadora)
4. CHAMADA PARA AÇÃO (CTA: Comente/Inscreva-se/Envie mensagem)
5. HASHTAGS SUGERIDAS

Retorne a resposta final formatada em Markdown elegante, clara e altamente persuasiva no idioma Português (Brasil).`;

    if (client) {
      // Call modern Gemini API using gemini-3.5-flash
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      const text = response.text || "Desculpe, o modelo de Inteligência Artificial não retornou nenhum texto.";
      return res.json({ script: text, source: "gemini" });
    } else {
      // Return beautiful, customized mock scripts if API key isn't provided
      console.warn("GEMINI_API_KEY is not defined. Using high-quality mock scripts fallback.");
      const fallbackScripts = `### 🌟 Sugestões de Roteiros (Modo de Demonstração - Sem Chave de API)

> Note: Como você está experimentando a plataforma, geramos estes roteiros estratégicos localmente focados em **${companyName}** adaptando os assuntos virais selecionados!

---

### Roteiro 1: O Segredo de Sucesso de Mercado Revelado ⚡
**Foco:** Inspirado no tópico de maior visualização do mercado.

*   **Gancho:** "Você já percebeu como 90% das empresas erram exatamente no mesmo lugar onde os líderes de mercado estão lucrando?"
*   **Problema:** Na área de **${companyArea}**, há muito barulho e poucas soluções que realmente trazem resultado focado e escalável. Muitos profissionais perdem horas seguindo tendências furadas.
*   **A Solução (${companyName}):** É aqui que a **${companyName}** entra. Nós mapeamos as melhores práticas tecnológicas para automatizar e otimizar todo esse processo para você, poupando até 70% do seu esforço.
*   **CTA (Chamada para Ação):** Ficou curioso sobre como aplicar isso no seu negócio hoje? Comente **"ANALISAR"** aqui embaixo e nosso time enviará um diagnóstico exclusivo!
*   **Hashtags:** #${companyName.replace(/\s+/g, "")} #MarketingPersuasivo #SucessoDeVendas #${companyArea.replace(/\s+/g, "")}

---

### Roteiro 2: Pare de Perder Tempo com Ferramentas Complexas 🛠️
**Foco:** Inspirado nas tendências mais comentadas das redes.

*   **Gancho:** "O erro número #1 que faz você perder clientes para a concorrência na área de **${companyArea}**..."
*   **Problema:** Clientes comentando e demonstrando interesse, mas sua equipe demora horas para responder de forma personalizada. A falta de acompanhamento imediato destrói as chances de fechamento.
*   **A Solução (${companyName}):** Desenvolvemos na **${companyName}** a solução ideal para gerenciar leads quentes logo que aparecem, centralizando as demandas com inteligência estrutural.
*   **CTA (Chamada para Ação):** Se você quer parar de perder vendas, envie uma mensagem privada com a frase **"EU QUERO"** para agendar um tour gratuito!
*   **Hashtags:** #EficiênciaOperacional #LeadsQuentes #EstratégiaDigital

---

### Roteiro 3: Check-list de Performance de Mercado 📊
**Foco:** Comparativo prático e educativo baseado em insights.

*   **Gancho:** "Salve este post antes que ele suma! 3 coisas simples que separam amadores de profissionais em **${companyArea}** hoje."
*   **Problema:** A maioria foca apenas em métricas de vaidade, esquecendo de capturar a real intenção de compra dos potenciais compradores em comentários e menções.
*   **A Solução (${companyName}):** Na **${companyName}**, criamos metodologias limpas para converter interesse espontâneo em receita previsível de forma rápida e segura.
*   **CTA (Chamada para Ação):** Gostou do conteúdo? Salve para consultar mais tarde e compartilhe com um parceiro de negócios que precisa ver isso hoje!
*   **Hashtags:** #CheckListSucesso #NegociosDoFuturo #InovacaoIntegrada`;

      return res.json({ script: fallbackScripts, source: "fallback" });
    }
  } catch (error: any) {
    console.error("Erro ao gerar roteiros:", error);
    res.status(500).json({ error: error.message || "Erro interno do servidor." });
  }
});

// Endpoint to generate strategic insights based on configured Target Market and Competitor list
app.post("/api/generate-market-insights", async (req, res) => {
  try {
    const { marketSegment, companyName, competitors } = req.body;

    if (!marketSegment) {
      return res.status(400).json({
        error: "Por favor, especifique o mercado de atuação.",
      });
    }

    const client = getGeminiClient();

    const competitorString = competitors && competitors.length > 0
      ? competitors.map((c: any) => `- Concorrente: ${c.name} (${c.handle}) na plataforma ${c.platform || "Instagram"} (Setor: ${c.category || "Geral"})`).join("\n")
      : "Nenhum concorrente cadastrado pelo usuário até o momento.";

    const prompt = `Você é um Consultor Estratégico de Negócios e Copywriter Sênior de Vendas de Alta Performance.
O usuário configurou sua empresa e seu mercado de atuação no sistema "Market Analist" para receber tendências operacionais, novidades exclusivas e sugestões de posicionamento para o negócio dele.

DADOS DE CONTEXTO DO USUÁRIO:
- Mercado de Atuação / Segmento Core: ${marketSegment}
- Nome da Empresa: ${companyName || "Minha Empresa"}
- Concorrentes em Monitoramento Ativo no Radar:
${competitorString}

SUA TAREFA:
Gere uma análise estratégica inspiradora, focado em trazer notícias/tendências quentes simuladas do momento e como se posicionar contra os competidores citados no nicho de ${marketSegment}.

Divida sua consultoria em formato Markdown de leitura agradável contendo:
1. ### 📈 TENDÊNCIAS QUENTES E NOVIDADES DO MERCADO DO MOMENTO
Identifique 3 tendências que estão mudando o comportamento do consumidor neste setor agora.
2. ### 🎯 RECOMENDAÇÕES PRÁTICAS PARA ${companyName.toUpperCase()} SE DESTACAR
Dicas de como atrair leads quentes e convertê-los de forma persuasiva.
3. ### 👥 ANÁLISE DE CONCORRÊNCIA E DIFERENCIAL COMPETITIVO
Sugestão de posicionamento contra os alvos listados no radar para que sua marca pareça única.
4. ### 💡 SUGESTÃO EXCLUSIVA DE CONTEÚDO VIRAL
Sugira um roteiro de postagem persuasivo contendo Gancho (Hook), Dor, Solução e Call-To-Action (Chamada para Ação).

Seja altamente objetivo, focado em alta conversão e prático. Idioma: Português (Brasil).`;

    if (client) {
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      const text = response.text || "A Inteligência Artificial não pôde retornar dados para essas configurações.";
      return res.json({ insights: text, source: "gemini" });
    } else {
      // Fallback response with beautiful mock data customized for their inputs
      const fallbackInsights = `## 📊 Novidades e Estratégia de Radar para: **${marketSegment}**
*(Demonstração Local - Sem Chave de API)*

### 📈 TENDÊNCIAS QUENTES E NOVIDADES DO MERCADO
1. **Atração Baseada em Prova Social Imediata:** Consumidores do setor de **${marketSegment}** estão comprando até 3x mais quando veem feedbacks de compradores reais estruturados em posts de vídeo do que em fotos promocionais de catálogo.
2. **Urgência Informativa:** Consumidores querem saber "por que precisam disso hoje". Posts educativos de "3 sinais que provam que você precisa de ajuda com..." estão com o maior engajamento registrado na semana.
3. **Conversões Conversacionais Rápidas:** A captação de leads por comentários e transição direta ao suporte individualizada garante fechamento muito mais ágil.

### 🎯 RECOMENDAÇÕES PRÁTICAS PARA **${companyName || "SUA EMPRESA"}**
*   **Posicionamento Inteligente:** Use as dores insolúveis dos seus concorrentes a seu favor. Mapeie os comentários deles para descobrir o que os clientes reclamam (falta de suporte, promessas vazias, designs complexos).
*   **Inovação nos Ganchos de Entrada:** No nicho de **${marketSegment}**, evite ganchos óbvios. Prefira "O que ninguém te conta sobre..." para quebrar o padrão visual nas redes.

### 👥 ANÁLISE DE CONCORRÊNCIA E DIFERENCIAL COMPETITIVO
*   Seus concorrentes monitorados (${competitors && competitors.length > 0 ? competitors.map((c:any) => c.name).join(", ") : "@PerfilConcorrente"}) estão focando essencialmente em promoções de desconto.
*   **Seu Diferencial:** Posicione a **${companyName || "sua marca"}** como a escolha premium de suporte de alta confiabilidade. Garanta agilidade comercial personalizada no privado!

### 💡 SUGESTÃO EXCLUSIVA DE CONTEÚDO VIRAL (Pronto para Postar)
*   **Gancho:** "Se os seus concorrentes soubessem disso, não estariam focando nas estratégias antigas de **${marketSegment}**..."
*   **A Dor:** Sentir que o mercado está saturado ou perder clientes pela falta de atitude tática acelerada.
*   **O Valor:** A **${companyName || "sua marca"}** resolve a dor unindo agilidade de processos e atendimento consultivo sênior.
*   **Chamada para Ação (CTA):** Comente **"${marketSegment.split(' ')[0].toUpperCase()}"** para enviarmos uma análise gratuita de viabilidade de canal direto no seu privado!`;

      return res.json({ insights: fallbackInsights, source: "fallback" });
    }
  } catch (error: any) {
    console.error("Erro ao gerar insights de mercado:", error);
    res.status(500).json({ error: error.message || "Erro interno do servidor." });
  }
});

// Start routing with Vite / production static assets
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite middleware mounted in development mode.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static assets from dist folder.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
