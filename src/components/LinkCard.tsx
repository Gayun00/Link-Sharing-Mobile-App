import { useState } from 'react';
import { Archive, ArchiveX, Trash2, Edit2, ExternalLink, X, Check, Tag } from 'lucide-react';
import { Link } from '../App';

interface LinkCardProps {
  link: Link;
  onUpdateLink: (id: string, updates: Partial<Link>) => void;
  onDeleteLink: (id: string) => void;
}

export function LinkCard({ link, onUpdateLink, onDeleteLink }: LinkCardProps) {
  const [isEditingMemo, setIsEditingMemo] = useState(false);
  const [memoText, setMemoText] = useState(link.memo);
  const [isEditingTags, setIsEditingTags] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const handleSaveMemo = () => {
    onUpdateLink(link.id, { memo: memoText });
    setIsEditingMemo(false);
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !link.tags.includes(tagInput.trim())) {
      onUpdateLink(link.id, { tags: [...link.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    onUpdateLink(link.id, { tags: link.tags.filter(t => t !== tag) });
  };

  const handleToggleArchive = () => {
    onUpdateLink(link.id, { archived: !link.archived });
  };

  return (
    <div className="bg-white border-b border-gray-200">
      {/* Thumbnail and Content */}
      <div className="p-4">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <div className="flex gap-3">
            {link.thumbnail && (
              <img
                src={link.thumbnail}
                alt={link.title}
                className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
              />
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-gray-900 mb-1 line-clamp-2">{link.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-2 mb-2">{link.description}</p>
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <ExternalLink className="w-3 h-3" />
                <span className="truncate">{new URL(link.url).hostname}</span>
              </div>
            </div>
          </div>
        </a>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-2">
          {link.tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
            >
              #{tag}
              {isEditingTags && (
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </span>
          ))}
          {isEditingTags && (
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                placeholder="태그 입력"
                className="px-2 py-1 border border-gray-300 rounded text-xs w-24"
                autoFocus
              />
              <button
                onClick={handleAddTag}
                className="p-1 text-blue-600 hover:bg-blue-50 rounded"
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Memo */}
        {(link.memo || isEditingMemo) && (
          <div className="mt-3">
            {isEditingMemo ? (
              <div className="space-y-2">
                <textarea
                  value={memoText}
                  onChange={(e) => setMemoText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none"
                  rows={3}
                  placeholder="메모를 입력하세요..."
                  autoFocus
                />
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => {
                      setMemoText(link.memo);
                      setIsEditingMemo(false);
                    }}
                    className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
                  >
                    취소
                  </button>
                  <button
                    onClick={handleSaveMemo}
                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    저장
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-yellow-50 rounded-lg text-sm text-gray-700">
                {link.memo}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 pb-3 flex items-center gap-2 border-t border-gray-100 pt-3">
        <button
          onClick={() => setIsEditingMemo(!isEditingMemo)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded"
        >
          <Edit2 className="w-4 h-4" />
          메모
        </button>
        <button
          onClick={() => setIsEditingTags(!isEditingTags)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded"
        >
          <Tag className="w-4 h-4" />
          태그
        </button>
        <button
          onClick={handleToggleArchive}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded"
        >
          {link.archived ? <ArchiveX className="w-4 h-4" /> : <Archive className="w-4 h-4" />}
          {link.archived ? '복원' : '보관'}
        </button>
        <button
          onClick={() => onDeleteLink(link.id)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded ml-auto"
        >
          <Trash2 className="w-4 h-4" />
          삭제
        </button>
      </div>
    </div>
  );
}
