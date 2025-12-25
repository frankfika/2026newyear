'use client';

import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
}

interface Meteor {
  id: number;
  x: number;
  delay: number;
}

export function Starfield() {
  const [stars, setStars] = useState<Star[]>([]);
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    // 生成星星
    const newStars: Star[] = [];
    for (let i = 0; i < 150; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        duration: Math.random() * 3 + 2,
      });
    }
    setStars(newStars);

    // 生成流星
    const newMeteors: Meteor[] = [];
    for (let i = 0; i < 3; i++) {
      newMeteors.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 10,
      });
    }
    setMeteors(newMeteors);
  }, []);

  return (
    <div className="starfield">
      {/* 星星 */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--opacity': star.opacity,
            '--duration': `${star.duration}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* 流星 */}
      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor"
          style={{
            left: `${meteor.x}%`,
            top: '-100px',
            animationDelay: `${meteor.delay}s`,
          }}
        />
      ))}

      {/* 渐变叠加层 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 40%), radial-gradient(ellipse at 20% 80%, rgba(251, 191, 36, 0.1) 0%, transparent 40%)',
        }}
      />
    </div>
  );
}
