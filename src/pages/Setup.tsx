import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useConnections } from '../context/ConnectionContext';
import { connectionService } from '../services/api';

const Setup = () => {
  const navigate = useNavigate();
  const { connections, setConnections } = useConnections();
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Jira State
  const [jiraUrl, setJiraUrl] = useState('');
  const [jiraEmail, setJiraEmail] = useState('');
  const [jiraToken, setJiraToken] = useState('');
  const [isTestingJira, setIsTestingJira] = useState(false);
  const [jiraError, setJiraError] = useState<string | null>(null);

  // LLM State
  const [llmProvider, setLlmProvider] = useState('Ollama');
  const [llmEndpoint, setLlmEndpoint] = useState('http://localhost:11434');
  const [llmKey, setLlmKey] = useState('');
  const [isTestingLlm, setIsTestingLlm] = useState(false);
  const [llmError, setLlmError] = useState<string | null>(null);

  const handleJiraTest = async () => {
    setIsTestingJira(true);
    setJiraError(null);
    setConnections(prev => ({ ...prev, jira: false }));
    const res = await connectionService.testJiraConnection(jiraUrl, jiraEmail, jiraToken);
    if (res.success) {
      setConnections(prev => ({ ...prev, jira: true }));
    } else {
      setJiraError(res.error || 'Connection Failed');
    }
    setIsTestingJira(false);
  };

  const handleLlmTest = async () => {
    setIsTestingLlm(true);
    setLlmError(null);
    setConnections(prev => ({ ...prev, llm: false }));
    const res = await connectionService.testLlmConnection(llmProvider, llmEndpoint, llmKey);
    if (res.success) {
      setConnections(prev => ({ ...prev, llm: true }));
    } else {
      setLlmError(res.error || 'Connection Failed');
    }
    setIsTestingLlm(false);
  };

  const handleContinue = () => {
    if (!connections.jira || !connections.llm) {
      setGlobalError("Please configure and successfully test both Jira and LLM connections before continuing.");
      return;
    }
    navigate('/test-planner/fetch');
  };

  return (
    <div className="p-8 space-y-8">
      {globalError && (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg flex items-center">
           <AlertCircle className="w-5 h-5 mr-2"/>
           {globalError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Jira Connection Block */}
        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 rounded-xl">
          <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-1">Jira Connection</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Connect to your Jira instance to fetch requirements</p>
          <div className="space-y-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Jira URL</label>
              <input type="text" value={jiraUrl} onChange={e => setJiraUrl(e.target.value)} placeholder="https://yourcompany.atlassian.net" className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-md text-sm text-slate-800 dark:text-slate-200 focus:ring focus:ring-blue-500/50 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Jira Email</label>
              <input type="email" value={jiraEmail} onChange={e => setJiraEmail(e.target.value)} placeholder="your-email@company.com" className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-md text-sm text-slate-800 dark:text-slate-200 focus:ring focus:ring-blue-500/50 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">API Token</label>
              <input type="password" value={jiraToken} onChange={e => setJiraToken(e.target.value)} placeholder="Your Jira API token" className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-md text-sm text-slate-800 dark:text-slate-200 focus:ring focus:ring-blue-500/50 outline-none" />
            </div>
          </div>
          <div className="flex space-x-4">
            <button onClick={handleJiraTest} disabled={isTestingJira} className="flex-1 flex justify-center items-center py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors">
              {isTestingJira ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Test & Save Connection"}
            </button>
          </div>
          {jiraError && <p className="mt-3 text-red-600 dark:text-red-400 text-xs flex items-center"><AlertCircle className="w-4 h-4 mr-1"/> {jiraError}</p>}
          {connections.jira && !jiraError && <p className="mt-3 text-green-600 dark:text-green-400 text-xs flex items-center"><CheckCircle2 className="w-4 h-4 mr-1"/> Connection Successful</p>}
        </div>

        {/* LLM Connection Block */}
        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 rounded-xl">
          <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-1">LLM Connection</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Select AI provider (Ollama, Groq) to generate test plans</p>
          <div className="space-y-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Provider</label>
              <select value={llmProvider} onChange={e => setLlmProvider(e.target.value)} className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-md text-sm text-slate-800 dark:text-slate-200 focus:ring focus:ring-purple-500/50 outline-none">
                <option value="Ollama">Ollama (Local)</option>
                <option value="Groq">Groq</option>
                <option value="OpenAI">OpenAI</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Endpoint URL</label>
              <input type="text" value={llmEndpoint} onChange={e => setLlmEndpoint(e.target.value)} placeholder="http://localhost:11434" className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-md text-sm text-slate-800 dark:text-slate-200 focus:ring focus:ring-purple-500/50 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">API Key (if required)</label>
              <input type="password" value={llmKey} onChange={e => setLlmKey(e.target.value)} placeholder="gsk_..." className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-md text-sm text-slate-800 dark:text-slate-200 focus:ring focus:ring-purple-500/50 outline-none" />
            </div>
          </div>
          <div className="flex space-x-4">
            <button onClick={handleLlmTest} disabled={isTestingLlm} className="flex-1 flex justify-center items-center py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors">
               {isTestingLlm ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Test Connection"}
            </button>
          </div>
          {llmError && <p className="mt-3 text-red-600 dark:text-red-400 text-xs flex items-center"><AlertCircle className="w-4 h-4 mr-1"/> {llmError}</p>}
          {connections.llm && !llmError && <p className="mt-3 text-green-600 dark:text-green-400 text-xs flex items-center"><CheckCircle2 className="w-4 h-4 mr-1"/> Connection Successful</p>}
        </div>
      </div>

      <button 
        onClick={handleContinue}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
      >
        Continue to Fetch Issues
      </button>
      
      {/* Divider Area Code ... (Truncated for brevity, but I will write it all) */}
       {/* Divider */}
       <div className="border-t border-slate-200 dark:border-slate-700 pt-8">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-1">Import from Test Management Tools</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Connect to your existing test case repositories and management platforms</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Jira Card */}
          <div className="p-6 border border-blue-200 dark:border-blue-900/50 rounded-xl bg-white dark:bg-slate-800">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 flex items-center justify-center font-bold">J</div>
                <span className="font-bold dark:text-slate-200">Jira</span>
              </div>
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs rounded-full">Available</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Import requirements and user stories from Atlassian Jira</p>
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
              Connect
            </button>
          </div>
          
          {/* TestRail Card */}
          <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 opacity-70">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold">TR</div>
                 <span className="font-bold dark:text-slate-200">TestRail</span>
              </div>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-full">Coming Soon</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Import existing test cases from TestRail</p>
            <button className="w-full py-2 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg">
              Notify Me
            </button>
          </div>

          {/* Zephyr Card */}
          <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 opacity-70">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold">Z</div>
                 <span className="font-bold dark:text-slate-200">Zephyr</span>
              </div>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-full">Coming Soon</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Sync test cases from Zephyr Scale/Squad</p>
            <button className="w-full py-2 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg">
              Notify Me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setup;
