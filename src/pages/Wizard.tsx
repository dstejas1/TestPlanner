
import { Outlet } from 'react-router-dom';
import { Target, History } from 'lucide-react';
import Stepper from '../components/Stepper';

const Wizard = () => {
  return (
    <div className="w-full">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Intelligent Test Planning Agent</h1>
            <p className="text-slate-500">Generate comprehensive test plans from Jira requirements using AI</p>
          </div>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
          <History className="w-4 h-4" />
          <span>View History</span>
        </button>
      </div>

      <Stepper />

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 min-h-[500px]">
        <Outlet />
      </div>
    </div>
  );
};

export default Wizard;
