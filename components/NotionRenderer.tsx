import React from 'react';
import { NotionBlock } from '../types';

const NotionRenderer: React.FC<{ blocks: NotionBlock[] }> = ({ blocks }) => {
  return (
    <div className="space-y-6">
      {blocks.map((block) => {
        if (block.type === 'heading_1') return <h1 key={block.id} className="text-4xl font-bold">{block.content}</h1>;
        if (block.type === 'heading_2') return <h2 key={block.id} className="text-3xl font-bold">{block.content}</h2>;
        if (block.type === 'bullet_list') {
          return (
            <ul key={block.id} className="list-disc pl-5 space-y-2">
              {block.content.split('\n').map((line, i) => (
                <li key={`${block.id}-${i}`}>{line}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'image') {
          return <img key={block.id} src={block.metadata?.url} alt={block.metadata?.caption || 'content'} className="w-full rounded-xl" />;
        }
        return (
          <p key={block.id} className="text-lg leading-relaxed opacity-80">
            {block.content}
          </p>
        );
      })}
    </div>
  );
};

export default NotionRenderer;
