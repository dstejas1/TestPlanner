# 🔍 Findings

- The Frontend must be heavily dynamic, allowing 'on the fly' ALM (Jira/ADO) and LLM (Ollama/GROQ) connection setup.
- All connections require a feature to 'Test Connection' before persisting.
- The generative core relies on parsing a Jira ID and feeding it along with `Test Plan - Template.docx` formatting to an LLM.
