
import { Home, BookOpen, Settings, Target } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-sidebar text-slate-300 flex flex-col">
      <div className="p-4 flex items-center space-x-2 border-b border-slate-700">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">TB</div>
        <div>
          <div className="text-white font-bold">TestingBuddy AI</div>
          <div className="text-xs text-slate-400">Testing Platform</div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 mb-2 text-xs font-semibold text-slate-500 uppercase">Main</div>
        <nav className="px-2 space-y-1">
          <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md bg-sidebar-active text-white">
           <Home className="w-4 h-4 mr-3" /> Dashboard
          </a>
          <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-sidebar-hover">
           <BookOpen className="w-4 h-4 mr-3" /> Curriculum
          </a>
          <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-sidebar-hover">
           <Settings className="w-4 h-4 mr-3" /> Settings
          </a>
        </nav>

        <div className="px-4 mt-8 mb-2 text-xs font-semibold text-slate-500 uppercase">Planning & Strategy</div>
        <nav className="px-2 space-y-1">
          <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-sidebar-hover text-white">
           <Target className="w-4 h-4 mr-3 text-pink-500" /> Intelligent Test Planning...
          </a>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
