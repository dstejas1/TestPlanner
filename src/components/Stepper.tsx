
import { useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const steps = [
  { id: 1, name: 'Setup', path: '/test-planner/setup' },
  { id: 2, name: 'Fetch Issues', path: '/test-planner/fetch' },
  { id: 3, name: 'Review', path: '/test-planner/review' },
  { id: 4, name: 'Test Plan', path: '/test-planner/plan' },
];

const Stepper = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between bg-slate-100 rounded-lg p-2 mb-8">
      {steps.map((step) => {
        const isActive = location.pathname.includes(step.path);
        return (
          <button
            key={step.id}
            onClick={() => navigate(step.path)}
            className={clsx(
              "flex-1 py-2 text-sm text-center rounded-md transition-colors",
              isActive ? "bg-white shadow-sm font-semibold text-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
            )}
          >
            {step.id}. {step.name}
          </button>
        );
      })}
    </div>
  );
};

export default Stepper;
