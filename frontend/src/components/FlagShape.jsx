import { useState } from 'react';
import { highQualityFlagUrl } from '../lib/flags';

const sizeClasses = {
  table: 'h-[26px] w-[42px]',
  fixture: 'h-[50px] w-[62px]',
  live: 'h-[37px] w-[54px]',
  mini: 'h-[24px] w-[36px]',
};

export default function FlagShape({
  team,
  accentColor = '#02E677',
  size = 'table',
  className = '',
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const sizeClass = sizeClasses[size] || sizeClasses.table;
  const shapeStyle = {
    borderColor: accentColor,
    borderRadius: '0 10px 0 10px',
  };

  if (team?.flag_url && !imageFailed) {
    return (
      <img
        alt=""
        className={`${sizeClass} shrink-0 border-2 object-cover ${className}`}
        src={highQualityFlagUrl(team.flag_url)}
        style={shapeStyle}
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${sizeClass} shrink-0 border-2 bg-black ${className}`}
      style={shapeStyle}
    />
  );
}
