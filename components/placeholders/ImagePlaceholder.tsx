
import React from 'react';
import { IMAGE_MAPPING, getImageForLabel } from '../imageMapping.ts';

interface ImagePlaceholderProps {
  label: string;
  className?: string;
  aspect?: 'square' | 'video' | 'wide' | 'tall';
  context?: string;
  index?: number;
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({ label, className = '', aspect = 'video', context, index }) => {
  const aspectClass = {
    square: 'aspect-square',
    video: 'aspect-video',
    wide: 'aspect-[21/9]',
    tall: 'aspect-[3/4]'
  }[aspect];

  // Try to get mapped image
  const imagePath = getImageForLabel(label, context, index) || IMAGE_MAPPING[label];

  // If we have an image path, render the actual image
  if (imagePath) {
    return (
      <div className={`overflow-hidden rounded-lg ${aspectClass} ${className}`}>
        <img 
          src={imagePath} 
          alt={label}
          className="object-cover w-full h-full rounded-lg"
        />
      </div>
    );
  }

  // Otherwise render placeholder
  return (
    <div className={`bg-gray-200 border-2 border-dashed border-brand-gold/30 flex items-center justify-center p-6 text-center rounded-sm group overflow-hidden ${aspectClass} ${className}`}>
      <span className="text-brand-gold font-medium text-sm md:text-base opacity-70 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
    </div>
  );
};

export default ImagePlaceholder;
