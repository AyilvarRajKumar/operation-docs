import { useState } from 'react';
import { ChevronRight, FileText, Folder, FolderOpen, BookOpen } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import type { FileNode } from '@/data/fileTree';
import { fileTree } from '@/data/fileTree';

interface SidebarProps {
  selectedFile: string | null;
  onFileSelect: (path: string) => void;
}

function FileTreeItem({
  node,
  depth,
  selectedFile,
  onFileSelect,
}: {
  node: FileNode;
  depth: number;
  selectedFile: string | null;
  onFileSelect: (path: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(depth === 0);

  if (node.type === 'file') {
    const isSelected = selectedFile === node.path;
    return (
      <button
        onClick={() => onFileSelect(node.path)}
        className={`flex items-center gap-2 w-full text-left px-2 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${
          isSelected
            ? 'bg-white/10 text-white'
            : 'text-neutral-400 hover:bg-white/5 hover:text-neutral-200'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        <FileText className="h-4 w-4 shrink-0 text-neutral-500" />
        <span className="truncate">{node.displayName}</span>
      </button>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger
        className="flex items-center gap-2 w-full text-left px-2 py-1.5 text-sm rounded-md transition-colors text-neutral-300 hover:bg-white/5 hover:text-white cursor-pointer"
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        <ChevronRight
          className={`h-3.5 w-3.5 shrink-0 text-neutral-500 transition-transform duration-200 ${
            isOpen ? 'rotate-90' : ''
          }`}
        />
        {isOpen ? (
          <FolderOpen className="h-4 w-4 shrink-0 text-neutral-400" />
        ) : (
          <Folder className="h-4 w-4 shrink-0 text-neutral-400" />
        )}
        <span className="truncate font-medium">{node.displayName}</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        {node.children?.map((child) => (
          <FileTreeItem
            key={child.path}
            node={child}
            depth={depth + 1}
            selectedFile={selectedFile}
            onFileSelect={onFileSelect}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function Sidebar({ selectedFile, onFileSelect }: SidebarProps) {
  return (
    <aside className="w-[280px] min-w-[280px] h-screen bg-[#0d0d0d] border-r border-white/10 flex flex-col">
      <div className="flex items-center gap-2 px-4 py-4 border-b border-white/10">
        <BookOpen className="h-5 w-5 text-neutral-400" />
        <h1 className="text-sm font-semibold text-neutral-200 truncate">
          Operation Docs
        </h1>
      </div>
      <ScrollArea className="flex-1 overflow-auto">
        <div className="py-2 px-1">
          {fileTree.map((node) => (
            <FileTreeItem
              key={node.path}
              node={node}
              depth={0}
              selectedFile={selectedFile}
              onFileSelect={onFileSelect}
            />
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
