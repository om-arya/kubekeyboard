'use client';

import { useEffect } from 'react';
import { Note } from '@/types/piano';

interface KeyProps {
  note: Note;
}

const colorVariants = {
  white: 'bg-white active:bg-gray-100',
  black: 'bg-black active:bg-gray-900',
};

export default function Key({ note }: KeyProps) {
  const color = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].includes(note) ? 'white' : 'black';

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;

      const keyPressed = event.key.toUpperCase();
      if (keyPressed == note) {
        console.log(keyPressed);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div
      className={`w-40 h-120 ${colorVariants[color]} border-r-2 border-b-2 border-l-2 border-black cursor-pointer`}
    ></div>
  );
}
