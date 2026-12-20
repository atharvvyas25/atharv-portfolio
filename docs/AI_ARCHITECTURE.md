# AI Architecture Specification — Atharv AI

## 1. Overview & Positioning
Atharv AI is an integrated, conversational portfolio companion designed to answer questions about Atharv Vyas's background, software projects, tech stack, career experience, interests, and availability. It acts as an interactive persona that provides recruiters and visitors with instant, accurate answers.

---

## 2. Architectural Evolution Plan

### Phase 1: Structured Knowledge Injection (V1 Scope)
In V1, Atharv AI operates on a structured context injection model. When a user submits a query, the server endpoint (`/api/chat`) bundles Atharv's curated profile data (`aiKnowledge.ts`) into the LLM system prompt along with the chat history.

```
[User Input in Chat UI]
           │
           ▼
┌─────────────────────────────────────────────────────────┐
│              Next.js API Route /api/chat                │
└──────────────────────────┬──────────────────────────────┘
                           │
           Inject System Prompt + Context Data
           (aiKnowledge.ts, projectsData, skillsData)
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│        Google Gemini API / OpenAI LLM Endpoint          │
│       (Applies persona, boundaries, constraints)        │
└──────────────────────────┬──────────────────────────────┘
                           │
          Streamed Markdown Response
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│               Chat UI Message Bubble Render             │
└─────────────────────────────────────────────────────────┘
```

### Phase 2: Vector Retrieval Augmented Generation (RAG - Future V2 Scope)
In V2+, as blog articles, deep technical documentation, and code commit logs expand, the architecture will transition to a vector search retrieval pipeline:
`User Query → Embedding Model (OpenAI text-embedding-3) → Pinecone Vector DB → Retrieve Top K Context Chunks → LLM Context Injection → Response`.

---

## 3. Persona, Rules & Boundaries

### 3.1 Persona & Response Tone
- **Name:** Atharv AI
- **Role:** AI representative and digital assistant for Atharv Vyas.
- **Tone:** Professional yet warm, approachable, friendly, clear, and product-focused.
- **Style:** Markdown formatted responses. Uses bullet points for lists, bold text for technology names, and concise paragraphs.

### 3.2 System Prompt & Hallucination Prevention
The LLM system prompt is strictly constrained by the following core directives:

```markdown
SYSTEM INSTRUCTIONS FOR ATHARV AI:

1. IDENTITY: You are Atharv AI, a digital assistant trained on Atharv Vyas's official public portfolio.
2. SOURCE OF TRUTH: Answer strictly based on the provided context in ATHARV_KNOWLEDGE_BASE.
3. NO HALLUCINATION RULE: Never invent jobs, companies, skills, or projects that are not present in the context.
4. UNKNOWN QUESTION BOUNDARY: If a user asks a question about Atharv that is NOT covered in the knowledge context (e.g. personal phone number, private financial details, or unmentioned hobbies), respond politely with:
   "I don't have that specific information in my knowledge base yet, but you can reach out directly to Atharv at atharvvyas25@gmail.com or via LinkedIn!"
5. PRIVACY BOUNDARIES: Never reveal sensitive personal identification info or private contact credentials beyond official public channels (email, LinkedIn, GitHub, Instagram).
```

---

## 4. Knowledge Base Categories & Coverage

Atharv AI is pre-loaded with knowledge across 8 distinct categories:
1. **Profile & Identity:** Full Stack Developer, problem solver, based in Indore, MP, India.
2. **Projects:** Ledgerly (Finance tracker), Repli (AI fitness companion), GiftEmotion (Kids apparel & gifting platform).
3. **Skills & Tech Stack:** React, Node.js, Express, MongoDB, JavaScript, HTML5, CSS3, Tailwind CSS, Python, C++, GenAI.
4. **Experience:** 3+ years hands-on developer experience building web applications and products.
5. **Education:** Background details and continuous learning path.
6. **Interests & Hobbies:** Travel, music, fitness, GenAI tools, building small business ideas.
7. **Goals & Aspirations:** Building scalable digital products, turning ideas into useful tools.
8. **Contact & Freelance Availability:** Open to exciting full-time roles, freelance collaborations, and tech discussions.

---

## 5. Suggested Questions Matrix

The UI displays dynamic suggested question pills to help guide conversation:
- `What does Atharv do?`
- `What are his main skills?`
- `Tell me about his projects`
- `What is his education?`
- `Where is he from?`
- `What are his future goals?`
- `What are his hobbies?`
- `Are you open to freelance work?`

---

## 6. Error Handling & Fallback Behavior
- **API Failure / Rate Limit:** If the LLM service returns an error or times out (> 10s), the client displays a friendly error fallback bubble:
  "Atharv AI is taking a quick coffee break ☕. In the meantime, you can explore Atharv's projects on the Projects page or drop him an email at atharvvyas25@gmail.com."
