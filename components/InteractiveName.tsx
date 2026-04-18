import React from 'react';

const InteractiveName: React.FC<{ name: string }> = ({ name }) => {
  return <h1 className="text-6xl lg:text-9xl font-bold tracking-tighter">{name}</h1>;
};

export default InteractiveName;
