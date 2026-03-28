
import { useNavigate } from 'react-router-dom';
import { Download } from 'lucide-react';

const FetchIssues = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Fetch Jira Requirements</h2>
      <p className="text-sm text-slate-500 mb-8">Enter project details to fetch user stories and requirements</p>

      <div className="space-y-6 max-w-2xl">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Product Name</label>
            <input type="text" placeholder="e.g., App.vwo.com" className="w-full p-3 border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Project Key <span className="text-red-500">*</span></label>
            <input type="text" placeholder="e.g., VWOAPP" className="w-full p-3 border border-slate-300 rounded-lg" />
          </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Sprint/Fix Version (Optional)</label>
            <input type="text" placeholder="e.g., Sprint 15 or leave empty for all open issues" className="w-full p-3 border border-slate-300 rounded-lg" />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Additional Context (Optional)</label>
            <textarea 
              rows={4} 
              placeholder="Any additional information about the product, testing goals, or constraints..."
              className="w-full p-3 border border-slate-300 rounded-lg resize-y"
            />
        </div>

        <button 
          onClick={() => navigate('/test-planner/review')}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg flex items-center justify-center space-x-2 transition-colors"
        >
          <Download className="w-5 h-5" />
          <span>Fetch Jira Issues</span>
        </button>
      </div>
    </div>
  );
};

export default FetchIssues;
