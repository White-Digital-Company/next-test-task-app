import React from 'react';

interface Props {
  className?: string;
}

export const Profile: React.FC<Props> = ({ className }) => {
  return (<div className={className}>
    profile
  </div>);
};