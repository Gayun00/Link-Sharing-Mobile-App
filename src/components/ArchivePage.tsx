import { LinkCard } from './LinkCard';
import { Link } from '../App';

interface ArchivePageProps {
  links: Link[];
  onUpdateLink: (id: string, updates: Partial<Link>) => void;
  onDeleteLink: (id: string) => void;
}

export function ArchivePage({ links, onUpdateLink, onDeleteLink }: ArchivePageProps) {
  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <p className="text-gray-500">아카이브된 링크가 없습니다</p>
      </div>
    );
  }

  return (
    <div className="pb-4">
      {links.map(link => (
        <LinkCard
          key={link.id}
          link={link}
          onUpdateLink={onUpdateLink}
          onDeleteLink={onDeleteLink}
        />
      ))}
    </div>
  );
}
