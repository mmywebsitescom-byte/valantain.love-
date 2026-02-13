
"use client";

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export const HeartBackground = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; delay: string; size: number; color: string }[]>([]);

  useEffect(() => {
    const colors = ['text-rose-300', 'text-pink-400', 'text-rose-200', 'text-purple-300'];
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      size: 16 + Math.random() * 24,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`heart-animation ${heart.color}`}
          style={{
            left: heart.left,
            animationDelay: heart.delay,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </div>
      ))}
    </div>
  );
};
