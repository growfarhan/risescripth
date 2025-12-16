import React from 'react';
import { Heart, Lightbulb, Share2, Smile } from 'lucide-react';

interface RiseCardProps {
  type: 'relatable' | 'insightful' | 'shareable' | 'emotional';
  content: string;
}

const config = {
  relatable: {
    icon: Heart,
    title: 'Relatable',
    color: 'bg-pink-100 text-pink-600',
    borderColor: 'border-pink-200'
  },
  insightful: {
    icon: Lightbulb,
    title: 'Insightful',
    color: 'bg-yellow-100 text-yellow-600',
    borderColor: 'border-yellow-200'
  },
  shareable: {
    icon: Share2,
    title: 'Shareable',
    color: 'bg-blue-100 text-blue-600',
    borderColor: 'border-blue-200'
  },
  emotional: {
    icon: Smile,
    title: 'Emotional',
    color: 'bg-purple-100 text-purple-600',
    borderColor: 'border-purple-200'
  }
};

const RiseCard: React.FC<RiseCardProps> = ({ type, content }) => {
  const { icon: Icon, title, color, borderColor } = config[type];

  return (
    <div className={`p-4 rounded-xl border ${borderColor} bg-white shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-center gap-2 mb-2">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon size={18} />
        </div>
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
};

export default RiseCard;