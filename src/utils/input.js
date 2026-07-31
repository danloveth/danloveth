import { useEffect, useState } from 'react';

const initialInput = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  drift: false,
  nitro: false,
};

export function useInput() {
  const [input, setInput] = useState(initialInput);

  useEffect(() => {
    const keyDown = (event) => {
      setInput((prev) => ({
        ...prev,
        forward: prev.forward || event.code === 'ArrowUp' || event.code === 'KeyW',
        backward: prev.backward || event.code === 'ArrowDown' || event.code === 'KeyS',
        left: prev.left || event.code === 'ArrowLeft' || event.code === 'KeyA',
        right: prev.right || event.code === 'ArrowRight' || event.code === 'KeyD',
        drift: prev.drift || event.code === 'ShiftLeft' || event.code === 'ShiftRight',
        nitro: prev.nitro || event.code === 'Space',
      }));
    };

    const keyUp = (event) => {
      setInput((prev) => ({
        ...prev,
        forward: event.code === 'ArrowUp' || event.code === 'KeyW' ? false : prev.forward,
        backward: event.code === 'ArrowDown' || event.code === 'KeyS' ? false : prev.backward,
        left: event.code === 'ArrowLeft' || event.code === 'KeyA' ? false : prev.left,
        right: event.code === 'ArrowRight' || event.code === 'KeyD' ? false : prev.right,
        drift: event.code === 'ShiftLeft' || event.code === 'ShiftRight' ? false : prev.drift,
        nitro: event.code === 'Space' ? false : prev.nitro,
      }));
    };

    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    return () => {
      window.removeEventListener('keydown', keyDown);
      window.removeEventListener('keyup', keyUp);
    };
  }, []);

  return input;
}
