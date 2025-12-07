import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { LinkCard } from './LinkCard';
import { Link } from '../App';

interface TagsPageProps {
  links: Link[];
  onUpdateLink: (id: string, updates: Partial<Link>) => void;
  onDeleteLink: (id: string) => void;
}

export function TagsPage({ links, onUpdateLink, onDeleteLink }: TagsPageProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // 모든 태그와 각 태그의 링크 수 계산
  const tagCounts = links.reduce((acc, link) => {
    link.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const tags = Object.keys(tagCounts).sort();
  const filteredLinks = selectedTag
    ? links.filter(link => link.tags.includes(selectedTag))
    : [];

  if (tags.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <p className="text-gray-500">태그가 없습니다</p>
        <p className="text-gray-400 text-sm mt-2">링크에 태그를 추가해보세요</p>
      </div>
    );
  }

  if (selectedTag) {
    return (
      <div>
        <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-16">
          <button
            onClick={() => setSelectedTag(null)}
            className="text-blue-600 text-sm"
          >
            ← 태그 목록으로
          </button>
          <h2 className="mt-2">#{selectedTag}</h2>
          <p className="text-sm text-gray-500">{filteredLinks.length}개의 링크</p>
        </div>
        <div className="pb-4">
          {filteredLinks.map(link => (
            <LinkCard
              key={link.id}
              link={link}
              onUpdateLink={onUpdateLink}
              onDeleteLink={onDeleteLink}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-4">
      <h2 className="mb-4">태그</h2>
      <div className="space-y-2">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">#{tag}</span>
              <span className="text-sm text-gray-500">{tagCounts[tag]}개</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
