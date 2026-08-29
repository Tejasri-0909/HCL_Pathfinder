import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface RatingWidgetProps {
  rating: number;
  onChange: (rating: number) => void;
}

export const RatingWidget: React.FC<RatingWidgetProps> = ({ rating, onChange }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex space-x-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="focus:outline-none transition-transform hover:scale-110"
        >
          <Star
            className={`w-10 h-10 ${
              star <= (hover || rating)
                ? 'fill-amber-400 text-amber-400'
                : 'fill-transparent text-gray-300'
            } transition-colors duration-200`}
          />
        </button>
      ))}
    </div>
  );
};
