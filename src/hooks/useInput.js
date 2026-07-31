import { useEffect, useState } from 'react';

const defaultInput = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  boost: false,
  jump: false,
};

export function useInput() {
  const [input, setInput] = useState(defaultInput);

  useEffect(() => {
    const handleKeyDown = (event) => {
      setInput((prev) => ({
        ...prev,
        forward: prev.forward || event.code === 'ArrowUp' || event.code === 'KeyW',
        backward: prev.backward || event.code === 'ArrowDown' || event.code === 'KeyS',
        left: prev.left || event.code === 'ArrowLeft' || event.code === 'KeyA',
        right: prev.right || event.code === 'ArrowRight' || event.code === 'KeyD',
        boost: prev.boost || event.code === 'ShiftLeft' || event.code === 'ShiftRight' || event.code === 'KeyX',
        jump: prev.jump || event.code === 'Space',
      }));
    };

    const handleKeyUp = (event) => {
      setInput((prev) => ({
        ...prev,
        forward: event.code === 'ArrowUp' || event.code === 'KeyW' ? false : prev.forward,
        backward: event.code === 'ArrowDown' || event.code === 'KeyS' ? false : prev.backward,
        left: event.code === 'ArrowLeft' || event.code === 'KeyA' ? false : prev.left,
        right: event.code === 'ArrowRight' || event.code === 'KeyD' ? false : prev.right,
        boost: event.code === 'ShiftLeft' || event.code === 'ShiftRight' || event.code === 'KeyX' ? false : prev.boost,
        jump: event.code === 'Space' ? false : prev.jump,
      }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return input;
}
