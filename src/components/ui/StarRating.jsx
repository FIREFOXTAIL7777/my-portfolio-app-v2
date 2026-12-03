import { useId, useState } from 'react';

export const StarRating = ({ defaultRating = 0, onRatingChange }) => {
  const [rating, setRating] = useState(defaultRating);
  const uniqueId = useId();

  const handleRating = (value) => {
    setRating(value);
    onRatingChange?.(value);
  };

  return (
    <div className="rating rating-md md:rating-sm rating-half">
      {Array.from({ length: 10 }, (_, index) => {
        const value = (index + 1) / 2;

        return (
          <input
            key={value}
            type="radio"
            disabled
            name={uniqueId}
            className={`mask mask-star-2 ${
              index % 2 === 0 ? 'mask-half-1' : 'mask-half-2'
            } bg-success`}
            aria-label={`${value} star`}
            checked={rating === value}
            onChange={() => handleRating(value)}
          />
        );
      })}
    </div>
  );
};
