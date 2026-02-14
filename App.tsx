import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChapterView from './components/ChapterView';
import { chapters } from './data';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [currentChapterId, setCurrentChapterId] = useState(chapters[0].id);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Initialize from local storage if needed in a real app
  
  const currentChapterIndex = chapters.findIndex(c => c.id === currentChapterId);
  const currentChapter = chapters[currentChapterIndex];

  const handleChapterComplete = () => {
    if (!completedChapters.includes(currentChapterId)) {
      setCompletedChapters(prev => [...prev, currentChapterId]);
    }
    
    // Auto-advance logic optional, for now just mark complete
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateChapter = (direction: 'next' | 'prev') => {
    const newIndex = direction === 'next' ? currentChapterIndex + 1 : currentChapterIndex - 1;
    if (newIndex >= 0 && newIndex < chapters.length) {
      setCurrentChapterId(chapters[newIndex].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        chapters={chapters}
        currentChapterId={currentChapterId}
        onSelectChapter={setCurrentChapterId}
        completedChapters={completedChapters}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 overflow-y-auto w-full">
        <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
          
          <ChapterView 
            chapter={currentChapter} 
            onChapterComplete={handleChapterComplete}
            isCompleted={completedChapters.includes(currentChapterId)}
          />

          {/* Navigation Footer */}
          <div className="max-w-3xl mx-auto flex justify-between pt-8 border-t border-slate-200 mt-8">
            <button
              onClick={() => navigateChapter('prev')}
              disabled={currentChapterIndex === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                currentChapterIndex === 0 
                  ? 'text-slate-300 cursor-not-allowed' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-primary'
              }`}
            >
              <ChevronLeft size={20} />
              Vorige
            </button>

            <button
              onClick={() => navigateChapter('next')}
              disabled={currentChapterIndex === chapters.length - 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                currentChapterIndex === chapters.length - 1
                  ? 'text-slate-300 cursor-not-allowed'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-primary'
              }`}
            >
              Volgende
              <ChevronRight size={20} />
            </button>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default App;
