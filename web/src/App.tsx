import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import MarkdownViewer from '@/components/MarkdownViewer';
import WelcomePage from '@/components/WelcomePage';
import Aurora from '@/components/Aurora';
import markdownContent from '@/data/markdownContent';

function App() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const content = selectedFile ? markdownContent[selectedFile] : null;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0a0a0a]">
      <Sidebar selectedFile={selectedFile} onFileSelect={setSelectedFile} />
      <main className="flex-1 relative overflow-hidden">
        {/* Aurora background */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Aurora
            colorStops={['#3b0764', '#1e1b4b', '#0c4a6e']}
            amplitude={0.8}
            blend={0.6}
            speed={0.4}
          />
        </div>
        {/* Content area */}
        <div className="relative z-10 h-full overflow-y-auto">
          {content ? (
            <MarkdownViewer content={content} filePath={selectedFile!} />
          ) : (
            <WelcomePage onNavigate={setSelectedFile} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
