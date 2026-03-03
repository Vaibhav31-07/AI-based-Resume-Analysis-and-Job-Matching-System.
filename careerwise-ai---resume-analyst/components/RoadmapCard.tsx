
import React from 'react';
import { RoadmapWeek } from '../types';

interface RoadmapCardProps {
  roadmap: RoadmapWeek[];
}

export const RoadmapCard: React.FC<RoadmapCardProps> = ({ roadmap }) => {
  return (
    <div className="space-y-4">
      {roadmap.map((week) => (
        <div key={week.week} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              {week.week}
            </div>
            {week.week < 4 && <div className="w-px h-full bg-blue-200 mt-2"></div>}
          </div>
          <div className="pb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Week {week.week}: {week.focus}</h4>
            <ul className="space-y-2">
              {week.tasks.map((task, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600 text-sm">
                  <span className="text-blue-500 mt-1">•</span>
                  {task}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};
