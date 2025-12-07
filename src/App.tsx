import { useState } from 'react';
import { LinkFeed } from './components/LinkFeed';
import { ArchivePage } from './components/ArchivePage';
import { TagsPage } from './components/TagsPage';
import { AddLinkModal } from './components/AddLinkModal';
import { Home, Archive, Tag, Plus } from 'lucide-react';

export type Link = {
  id: string;
  url: string;
  title: string;
  description: string;
  thumbnail: string;
  memo: string;
  tags: string[];
  archived: boolean;
  createdAt: number;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'feed' | 'archive' | 'tags'>('feed');
  const [links, setLinks] = useState<Link[]>(() => {
    const saved = localStorage.getItem('savedLinks');
    if (saved) {
      return JSON.parse(saved);
    }
    // 초기 샘플 데이터
    return [
      {
        id: '1',
        url: 'https://example.com/article1',
        title: 'The Future of Web Development',
        description: 'Exploring the latest trends and technologies shaping the future of web development...',
        thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
        memo: '',
        tags: ['development', 'web'],
        archived: false,
        createdAt: Date.now() - 1000000,
      },
      {
        id: '2',
        url: 'https://example.com/article2',
        title: 'Best Recipes for Busy Weeknights',
        description: 'Quick and easy recipes that take less than 30 minutes to prepare...',
        thumbnail: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=400&h=300&fit=crop',
        memo: '저녁에 만들어보기',
        tags: ['food', 'recipes'],
        archived: false,
        createdAt: Date.now() - 2000000,
      },
      {
        id: '3',
        url: 'https://example.com/article3',
        title: 'Top Travel Destinations for 2025',
        description: 'Discover the most exciting places to visit in the coming year...',
        thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop',
        memo: '',
        tags: ['travel'],
        archived: false,
        createdAt: Date.now() - 3000000,
      },
      {
        id: '4',
        url: 'https://example.com/article4',
        title: 'Mastering React Hooks',
        description: 'A comprehensive guide to understanding and using React Hooks effectively...',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
        memo: '',
        tags: ['development', 'react'],
        archived: false,
        createdAt: Date.now() - 4000000,
      },
    ];
  });
  const [showAddModal, setShowAddModal] = useState(false);

  const saveLinks = (newLinks: Link[]) => {
    setLinks(newLinks);
    localStorage.setItem('savedLinks', JSON.stringify(newLinks));
  };

  const addLink = (link: Omit<Link, 'id' | 'createdAt'>) => {
    const newLink: Link = {
      ...link,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    saveLinks([newLink, ...links]);
  };

  const updateLink = (id: string, updates: Partial<Link>) => {
    saveLinks(links.map(link => link.id === id ? { ...link, ...updates } : link));
  };

  const deleteLink = (id: string) => {
    saveLinks(links.filter(link => link.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-10">
        <div className="max-w-md mx-auto px-4 py-3">
          <h1>LinkKeeper</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto pt-16 pb-20">
        {currentPage === 'feed' && (
          <LinkFeed
            links={links.filter(link => !link.archived)}
            onUpdateLink={updateLink}
            onDeleteLink={deleteLink}
          />
        )}
        {currentPage === 'archive' && (
          <ArchivePage
            links={links.filter(link => link.archived)}
            onUpdateLink={updateLink}
            onDeleteLink={deleteLink}
          />
        )}
        {currentPage === 'tags' && (
          <TagsPage
            links={links.filter(link => !link.archived)}
            onUpdateLink={updateLink}
            onDeleteLink={deleteLink}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto flex">
          <button
            onClick={() => setCurrentPage('feed')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentPage === 'feed' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">피드</span>
          </button>
          <button
            onClick={() => setCurrentPage('tags')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentPage === 'tags' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Tag className="w-6 h-6" />
            <span className="text-xs">태그</span>
          </button>
          <button
            onClick={() => setCurrentPage('archive')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentPage === 'archive' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Archive className="w-6 h-6" />
            <span className="text-xs">아카이브</span>
          </button>
        </div>
      </nav>

      {/* Floating Add Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Add Link Modal */}
      {showAddModal && (
        <AddLinkModal
          onClose={() => setShowAddModal(false)}
          onAdd={addLink}
        />
      )}
    </div>
  );
}
