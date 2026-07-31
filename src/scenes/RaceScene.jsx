import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import Vehicle from '../components/Vehicle.jsx';
import TrackEnvironment from '../components/TrackEnvironment.jsx';
import { useInput } from '../hooks/useInput.js';

function RaceScene({ activeCar, activeTrack, gameState, setHud, setGameState }) {
  const sceneRef = useRef();
  const vehicleRef = useRef();
  const [raceStartTime, setRaceStartTime] = useState(0);
  const input = useInput();
  const position = useRef([0, 1.2, 0]);
  const rotation = useRef([0, 0, 0]);
  const jumpVelocity = useRef(0);
  const currentSpeed = useRef(0);

  useEffect(() => {
    setRaceStartTime(performance.now());
    if (!gameState.raceActive) {
      setGameState((prev) => ({ ...prev, raceActive: true, results: null }));
    }
  }, [activeCar, activeTrack, gameState.raceActive, setGameState]);

  useFrame((state, delta) => {
    if (!gameState.raceActive || gameState.paused) return;

    const turn = input.left ? 1 : input.right ? -1 : 0;
    const forward = input.forward ? 1 : 0;
    const reverse = input.backward ? -1 : 0;
    const boost = input.boost ? 2 : 1;
    const movementSign = forward ? 1 : reverse ? -1 : 0;

    const targetSpeed = movementSign
      ? Math.abs(movementSign) * (activeCar.topSpeed * 0.18 + 14) * boost
      : 0;
    currentSpeed.current += (targetSpeed - currentSpeed.current) * Math.min(1, delta * 8);
    const speed = currentSpeed.current;
    const turnSpeed = 2.2;

    rotation.current[1] += turn * turnSpeed * delta * (movementSign ? 1 : 0.5);
    const directionX = Math.sin(rotation.current[1]);
    const directionZ = Math.cos(rotation.current[1]);

    position.current[0] += directionX * speed * delta * movementSign;
    position.current[2] += directionZ * speed * delta * movementSign;

    if (input.jump && position.current[1] <= 1.21 && jumpVelocity.current === 0) {
      jumpVelocity.current = 8;
    }

    if (position.current[1] > 1.2 || jumpVelocity.current !== 0) {
      position.current[1] += jumpVelocity.current * delta;
      jumpVelocity.current -= 22 * delta;
      if (position.current[1] <= 1.2) {
        position.current[1] = 1.2;
        jumpVelocity.current = 0;
      }
    }

    if (vehicleRef.current) {
      vehicleRef.current.position.set(position.current[0], position.current[1], position.current[2]);
      vehicleRef.current.rotation.set(rotation.current[0], rotation.current[1], rotation.current[2]);
    }

    const elapsed = ((performance.now() - raceStartTime) / 1000).toFixed(1);
    setHud({
      speed: Math.round(speed * 16),
      gear: reverse ? 0 : forward ? 5 : 1,
      nitro: input.boost ? 100 : 100,
      lap: 1,
      position: 1,
      raceTime: elapsed,
    });

    const cameraPosition = new Vector3(
      position.current[0] - directionX * 8,
      position.current[1] + 5.2,
      position.current[2] - directionZ * 10
    );
    const targetPosition = new Vector3(position.current[0], position.current[1] + 1.5, position.current[2]);
    state.camera.position.lerp(cameraPosition, 0.16);
    state.camera.lookAt(targetPosition);
  });

  return (
    <group ref={sceneRef}>
      <TrackEnvironment track={activeTrack} />
      <Vehicle ref={vehicleRef} color={activeCar.color} />
    </group>
  );
}

export default RaceScene;
