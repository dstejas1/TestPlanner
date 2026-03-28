
import { useNavigate } from 'react-router-dom';
import { RefreshCw, LayoutTemplate } from 'lucide-react';

const Review = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 space-y-6">
      
      {/* Top Banner */}
      <div className="flex justify-between items-center border border-slate-200 rounded-lg p-4 bg-white shadow-sm">
        <div className="flex items-center space-x-2">
          <span className="flex items-center justify-center w-6 h-6 rounded bg-slate-100 border border-slate-300 text-xs font-mono">J</span>
          <span className="font-medium text-slate-700 text-sm">None</span>
        </div>
        <button className="flex items-center space-x-2 text-sm text-slate-600 hover:text-slate-800">
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Issues</span>
        </button>
      </div>

      {/* Additional Context Box */}
      <div className="border border-slate-200 rounded-lg p-6 bg-white shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 mb-1">Additional Context & Notes</h2>
        <p className="text-sm text-slate-500 mb-4">Add any additional context, special requirements, or constraints</p>
        <textarea 
          rows={5} 
          placeholder="Add any additional context about the testing approach, special requirements, constraints, team structure, or specific areas of focus..."
          className="w-full p-4 border border-slate-300 rounded-lg resize-y text-slate-700 text-sm"
        />
      </div>

      {/* Review Box */}
      <div className="border border-slate-200 rounded-lg p-6 bg-white shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-1">Review Jira Issues (0)</h2>
          <p className="text-sm text-slate-500">Issues that will be used to generate the test plan</p>
        </div>
        {/* Empty State placeholder */}
        <div className="py-8 flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
           No issues imported yet.
        </div>

        <button 
          onClick={() => navigate('/test-planner/plan')}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg flex items-center justify-center space-x-2 transition-colors"
        >
          <LayoutTemplate className="w-5 h-5" />
          <span>Generate Test Plan</span>
        </button>
      </div>

    </div>
  );
};

export default Review;
