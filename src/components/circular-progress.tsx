import React from "react";
import Image from "next/image";

interface CircularProgressProps {
  size?: number;
  strokeWidth?: number;
  progress: number;
  imageSrc: string;
  imagePadding?: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  size = 100,
  strokeWidth = 6,
  progress,
  imageSrc,
  imagePadding = 4,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const imageSize = radius * 2 - imagePadding * 2;
  const center = size / 2;

  return (
    <div className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} shapeRendering="geometricPrecision" >
        <circle
          cx={center}
          cy={center}
          r={radius}

          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="stroke-primary"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>

      <Image
        src={imageSrc}
        alt="an user logo image circled with progress bar"
        width={imageSize}
        height={imageSize}
        className="
          rounded-full    
          object-cover     
          absolute        
        "
        style={{
          left: center - imageSize / 2,
          top: center - imageSize / 2,
        }}
      />
    </div>
  );
};
