import React from 'react';

export interface TextProps {
  text: string;
}

export const Text: React.FC<TextProps> = ({ text }) => {
  return (
    <div>
      {text}
    </div>
  );
};

