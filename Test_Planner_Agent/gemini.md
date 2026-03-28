# 🧩 Test Planner Agent - Project Constitution (gemini.md)

## 1. Identity & Rules
- **Target**: Intelligent test plan creator agent.
- **Frontend**: React (Vite).
- **Connections**: Dynamically add and test connections to Jira, ADO, X-Ray, Ollama, Groq, etc.

## 2. JSON Data Schema

### 📥 Input Payload Shape
```json
{
  "integrations": [
    {
      "type": "ALM",
      "provider": "Jira | ADO | X-Ray",
      "url": "string",
      "auth_token": "string"
    },
    {
      "type": "LLM",
      "provider": "Ollama | GROQ | OpenAI",
      "url": "string",
      "api_key": "string"
    }
  ],
  "execution": {
    "ticket_id": "string (e.g., PROJ-123)",
    "additional_context": "string"
  }
}
```

### 📤 Output Payload Shape
```json
{
  "status": "success | error",
  "test_plan": {
    "markdown_content": "string",
    "docx_download_url": "string"
  },
  "errors": []
}
```
