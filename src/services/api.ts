/* eslint-disable */
// @ts-nocheck

export const connectionService = {
  async testJiraConnection(url: string, email: string, token: string) {
    try {
      if (!url || !email || !token) {
         return { success: false, error: 'All Jira fields are required.' };
      }
      // We use a safe check targeting Jira's server info endpoint
      const cleanUrl = url.replace(/\/$/, '');
      const response = await fetch(`${cleanUrl}/rest/api/3/serverInfo`, {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${btoa(`${email}:${token}`)}`,
          'Accept': 'application/json'
        }
      });
      
      if (!response.ok) {
         return { success: false, error: `Jira API Error: ${response.status} ${response.statusText}. Please check URL and credentials.` };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error reaching Jira. Could be a CORS issue or invalid URL.' };
    }
  },
  
  async testLlmConnection(provider: string, endpoint: string, key: string) {
    try {
      if (provider.includes('Ollama')) {
        if (!endpoint) return { success: false, error: 'Ollama endpoint is required.' };
        const cleanUrl = endpoint.replace(/\/$/, '');
        const response = await fetch(`${cleanUrl}`, { method: 'GET' });
        if (!response.ok) return { success: false, error: `Ollama Error: ${response.status}` };
        return { success: true };
      }
      else if (provider === 'Groq' || provider === 'OpenAI') {
        if (!key) return { success: false, error: 'API Key is required for Cloud LLMs.' };
        const testUrl = provider === 'Groq' ? 'https://api.groq.com/openai/v1/models' : 'https://api.openai.com/v1/models';
        const response = await fetch(testUrl, {
          headers: { 'Authorization': `Bearer ${key}` }
        });
        if (!response.ok) return { success: false, error: `${provider} Error: ${response.status} ${response.statusText}. Please check your API key.` };
        return { success: true };
      }
      return { success: false, error: 'Unsupported provider' };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error confirming LLM connection.' };
    }
  }
};

export const jiraService = {
  async fetchIssues(_projectKey: string, _sprint?: string) {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: 'VWOAPP-101', summary: 'User Authentication flow' },
      { id: 'VWOAPP-102', summary: 'Dashboard metric charts' }
    ]), 1500));
  }
};

export const llmService = {
  // @ts-ignore
  async generateTestPlan(_issues: any[], _context: string, _targetTemplate: string = 'Test Plan - Template.docx') {
    return new Promise((resolve) => setTimeout(() => resolve({
      markdown: '# Generated Test Plan\n\n## Abstract\n...',
      downloadUrl: '/mock/download/url'
    }), 3000));
  }
};
