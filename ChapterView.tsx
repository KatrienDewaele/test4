import React, { useState, useEffect } from 'react';
import { Chapter } from '../types';
import Quiz from './Quiz';
import Flashcards from './Flashcards';
import { Video, Mic, Lightbulb } from 'lucide-react';

interface ChapterViewProps {
  chapter: Chapter;
  onChapterComplete: () => void;
  isCompleted: boolean;
}

const ChapterView: React.FC<ChapterViewProps> = ({ chapter, onChapterComplete, isCompleted }) => {
  const [showQuiz, setShowQuiz] = useState(false);

  // Reset quiz state when chapter changes
  useEffect(() => {
    setShowQuiz(false);
  }, [chapter.id]);

  return (
    <div className="max-w-3xl mx-auto pb-20">
      {/* Header */}
      <header className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{chapter.title}</h1>
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="bg-slate-100 px-2 py-1 rounded">⏱️ {chapter.estimatedTime} min</span>
          {isCompleted && <span className="text-green-600 font-medium">✅ Voltooid</span>}
        </div>
      </header>

      {/* Activation Question */}
      {chapter.activationQuestion && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <Lightbulb className="text-accent shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-amber-900 mb-1">Activering</h3>
              <p className="text-amber-800 italic">{chapter.activationQuestion}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {chapter.type === 'content' && chapter.content && (
        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-8">
          {chapter.content.map((section, idx) => (
            <section key={idx}>
              {section.title && <h2 className="text-xl font-bold text-primary mb-3">{section.title}</h2>}
              <p className="mb-4">{section.text}</p>
              
              {section.list && (
                <ul className="list-disc pl-5 space-y-2 mb-4">
                  {section.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {section.image && (
                <figure className="my-6">
                  <img 
                    src={section.image} 
                    alt={section.imageCaption || "Illustratie"} 
                    className="w-full rounded-lg shadow-md border border-slate-200"
                  />
                  {section.imageCaption && (
                    <figcaption className="text-center text-sm text-slate-500 mt-2 italic">
                      {section.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </section>
          ))}
        </div>
      )}

      {/* Media Type */}
      {chapter.type === 'media' && (
        <div className="space-y-8">
            <div className="prose prose-slate max-w-none mb-6">
                 {chapter.content?.map((section, idx) => (
                     <p key={idx}>{section.text}</p>
                 ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Podcast Card */}
                <div className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer bg-white group">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                        <Mic size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Podcast: Het Puberbrein</h3>
                    <p className="text-slate-600 text-sm mb-4">Luister naar een diepgaand gesprek over de werking van het brein tijdens de adolescentie.</p>
                    <button className="text-primary font-medium text-sm flex items-center gap-1">
                        Nu Luisteren &rarr;
                    </button>
                </div>

                 {/* Video Card */}
                 <div className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer bg-white group">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-4 group-hover:scale-110 transition-transform">
                        <Video size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Video: Synthese</h3>
                    <p className="text-slate-600 text-sm mb-4">Bekijk de visuele samenvatting van de 5 ontwikkelingsperspectieven.</p>
                    <button className="text-primary font-medium text-sm flex items-center gap-1">
                        Nu Bekijken &rarr;
                    </button>
                </div>
            </div>
            
            <div className="mt-8 p-4 bg-slate-100 rounded text-center text-sm text-slate-500">
                (Media bestanden worden later toegevoegd)
            </div>
            
            <button 
                onClick={onChapterComplete}
                className="mt-8 w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
            >
                Hoofdstuk Afronden
            </button>
        </div>
      )}

      {/* Flashcards Type */}
      {chapter.type === 'flashcards' && chapter.flashcards && (
        <div>
           <Flashcards cards={chapter.flashcards} />
           <div className="text-center mt-8">
                <button 
                    onClick={onChapterComplete}
                    className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                >
                    Ik heb geoefend!
                </button>
           </div>
        </div>
      )}

      {/* Hinge Questions / Completion Logic for Content Type */}
      {chapter.type === 'content' && (
        <div className="mt-12 pt-8 border-t border-slate-200">
            {chapter.hingeQuestions && chapter.hingeQuestions.length > 0 ? (
                !showQuiz ? (
                    <div className="text-center">
                        <p className="text-slate-600 mb-4">Heb je alles goed begrepen? Doe de check.</p>
                        <button 
                            onClick={() => setShowQuiz(true)}
                            className="px-6 py-3 bg-white border-2 border-primary text-primary font-bold rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            Start Hinge Questions
                        </button>
                    </div>
                ) : (
                    <Quiz questions={chapter.hingeQuestions} onComplete={onChapterComplete} />
                )
            ) : (
                <div className="text-center">
                    <button 
                        onClick={onChapterComplete}
                        className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                    >
                        Hoofdstuk Afronden
                    </button>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default ChapterView;