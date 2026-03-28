
import { FileText } from 'lucide-react';

const TestPlan = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[500px] p-8">
      <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
        <FileText className="w-8 h-8 text-slate-500" />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">No test plan generated yet</h2>
      <p className="text-slate-500 text-center max-w-sm">
        Complete the previous steps to generate your test plan
      </p>
    </div>
  );
};

export default TestPlan;
