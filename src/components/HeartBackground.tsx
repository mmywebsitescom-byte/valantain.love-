"use client";

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export const HeartBackground = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; delay: string; size: number; color: string; duration: string }[]>([]);

  useEffect(() => {
    const colors = [
      'text-rose-200', 
      'text-pink-300', 
      'text-rose-300', 
      'text-purple-200', 
      'text-red-100',
      'text-pink-200'
    ];
    // Increase to 40 hearts for a more lush background
    const newHearts = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 25}s`,
      duration: `${15 + Math.random() * 15}s`,
      size: 15 + Math.random() * 35,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`heart-animation ${heart.color} opacity-0`}
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </div>
      ))}
    </div>
  );
};