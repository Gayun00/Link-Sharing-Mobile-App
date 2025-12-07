import { useEffect, useState, useRef } from 'react';
import { LinkCard } from './LinkCard';
import { Link } from '../App';

interface LinkFeedProps {
  links: Link[];
  onUpdateLink: (id: string, updates: Partial<Link>) => void;
  onDeleteLink: (id: string) => void;
}

export function LinkFeed({ links, onUpdateLink, onDeleteLink }: LinkFeedProps) {
  const [displayedLinks, setDisplayedLinks] = useState<Link[]>([]);
  const [page, setPage] = useState(0);
  const observerTarget = useRef<HTMLDivElement>(null);
  const itemsPerPage = 5;

  useEffect(() => {
    // 초기 로드
    loadMoreItems();
  }, [links]);

  const loadMoreItems = () => {
    if (links.length === 0) return;

    const startIndex = (page * itemsPerPage) % links.length;
    const newItems: Link[] = [];

    for (let i = 0; i < itemsPerPage; i++) {
      const index = (startIndex + i) % links.length;
      newItems.push(links[index]);
    }

    setDisplayedLinks(prev => [...prev, ...newItems]);
    setPage(prev => prev + 1);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          loadMoreItems();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [page, links]);

  // links 배열이 변경되면 displayedLinks 초기화
  useEffect(() => {
    setDisplayedLinks([]);
    setPage(0);
  }, [links.length]);

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <p className="text-gray-500">저장된 링크가 없습니다</p>
        <p className="text-gray-400 text-sm mt-2">+ 버튼을 눌러 링크를 추가해보세요</p>
      </div>
    );
  }

  return (
    <div className="pb-4">
      {displayedLinks.map((link, index) => (
        <LinkCard
          key={`${link.id}-${index}`}
          link={link}
          onUpdateLink={onUpdateLink}
          onDeleteLink={onDeleteLink}
        />
      ))}
      <div ref={observerTarget} className="h-4" />
    </div>
  );
}
