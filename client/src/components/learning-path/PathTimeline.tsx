import React from 'react';
import { PathNode, PathNodeProps } from './PathNode';

interface PathTimelineProps {
  nodes: PathNodeProps[];
}

export const PathTimeline: React.FC<PathTimelineProps> = ({ nodes }) => {
  return (
    <div className="relative py-8 pl-4 sm:pl-8">
      {/* Vertical line */}
      <div className="absolute left-[31px] sm:left-[47px] top-0 bottom-0 w-1 bg-gray-100 z-0 rounded-full" />
      
      <div className="space-y-12">
        {nodes.map((node, i) => (
          <PathNode key={i} {...node} isLast={i === nodes.length - 1} />
        ))}
      </div>
    </div>
  );
};
