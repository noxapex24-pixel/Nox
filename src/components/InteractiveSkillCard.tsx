import React, { useState, useRef } from 'react';
import { SkillIcon } from './SkillIcon';

interface InteractiveSkillCardProps {
  name: string;
}

export const InteractiveSkillCard: React.FC<InteractiveSkillCardProps> = ({ name }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransformStyle(
      `perspective(600px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px) scale(1.02)`
    );
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransformStyle('perspective(600px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: isHovered
          ? 'transform 0.1s ease-out, box-shadow 0.25s ease-out, border-color 0.25s ease-out'
          : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease',
      }}
      className="group relative bg-[#EDEDED] p-4 sm:p-5 rounded-2xl border border-gray-300/70 shadow-sm flex items-center gap-3 sm:gap-4 hover:bg-white hover:border-blue-400 hover:shadow-[0_8px_25px_-8px_rgba(37,99,235,0.25)] cursor-default will-change-transform select-none"
    >
      {/* Subtle hover background highlight */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Interactive Tech Icon Container */}
      <div className="relative z-10 p-2.5 rounded-xl bg-white border border-gray-200/80 shadow-xs text-blue-600 group-hover:scale-110 group-hover:border-blue-200 transition-all duration-300 flex-shrink-0 flex items-center justify-center">
        <SkillIcon name={name} className="w-5 h-5" />
      </div>

      {/* Skill Details */}
      <div className="relative z-10 overflow-hidden min-w-0 flex-1">
        <h4 className="text-gray-900 font-bold text-sm sm:text-base group-hover:text-blue-600 transition-colors truncate">
          {name}
        </h4>
        <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">
          Verified Standard
        </span>
      </div>
    </div>
  );
};
