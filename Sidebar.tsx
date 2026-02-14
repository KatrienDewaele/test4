import React from 'react';
import { Chapter } from '../types';
import { CheckCircle, Circle, Menu, X } from 'lucide-react';

interface SidebarProps {
  chapters: Chapter[];
  currentChapterId: string;
  onSelectChapter: (id: string) => void;
  completedChapters: string[];
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  chapters, 
  currentChapterId, 
  onSelectChapter, 
  completedChapters,
  isOpen,
  toggleSidebar
}) => {
  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-white rounded-md shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Content */}
      <div className={`
        fixed top-0 left-0 h-full bg-surface border-r border-slate-200 w-64 z-40 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static flex flex-col
      `}>
        <div className="p-6 border-b border-slate-100 bg-secondary text-white">
          <h1 className="text-xl font-bold leading-tight">De Leerling in Ontwikkeling</h1>
          <p className="text-xs text-slate-300 mt-2">Leerpad Ontwikkelingspsychologie</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {chapters.map((chapter, index) => {
            const isActive = chapter.id === currentChapterId;
            const isCompleted = completedChapters.includes(chapter.id);

            return (
              <button
                key={chapter.id}
                onClick={() => {
                  onSelectChapter(chapter.id);
                  if (window.innerWidth < 768) toggleSidebar();
                }}
                className={`
                  w-full flex items-center p-3 rounded-lg text-left transition-colors
                  ${isActive ? 'bg-slate-100 border-l-4 border-primary' : 'hover:bg-slate-50'}
                `}
              >
                <div className="mr-3 text-primary">
                  {isCompleted ? <CheckCircle size={20} /> : <Circle size={20} />}
                </div>
                <div>
                  <div className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-slate-700'}`}>
                    {index + 1}. {chapter.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {chapter.estimatedTime} min
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
            <span>Voortgang</span>
            <span>{Math.round((completedChapters.length / chapters.length) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div 
              className="bg-accent h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${(completedChapters.length / chapters.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
