import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import Vehicle from '../components/Vehicle.jsx';
import TrackEnvironment from '../components/TrackEnvironment.jsx';
import { useInput } from '../utils/input.js';

function RaceScene({ activeCar, activeTrack, gameState, setHud, setGameState, managers, onRaceEnd }) {
  const sceneRef = useRef();
  const [carPosition, setCarPosition] = useState([0, 1.2, 0]);
  const [carRotation, setCarRotation] = useState([0, 0, 0]);
  const [cameraMode] = useState('chase');
  const [raceStartTime, setRaceStartTime] = useState(0);
  const input = useInput();

  useEffect(() => {
    setRaceStartTime(performance.now());
    if (!gameState.raceActive) {
      setGameState((prev) => ({ ...prev, raceActive: true, results: null }));
    }
    managers.gameManager.initRace({ playerCar: activeCar, track: activeTrack, difficulty: 'medium', onRaceEnd: results => {
      setGameState((prev) => ({ ...prev, results, raceActive: false }));
      if (typeof onRaceEnd === 'function') onRaceEnd(results);
    }});
  }, [activeCar, activeTrack, gameState.raceActive, managers.gameManager, onRaceEnd, setGameState]);

  useFrame((state, delta) => {
    if (!gameState.raceActive || gameState.paused) return;

    const forward = input.forward ? 1 : input.backward ? -0.5 : 0;
    const turn = input.left ? 1 : input.right ? -1 : 0;
    const speed = Math.max(0, 2 + activeCar.topSpeed * 0.03 + forward * 1.8);
    const nextZ = carPosition[2] + speed * delta * 5;
    const nextX = carPosition[0] + turn * speed * delta * 0.6;
    const nextRotation = [0, -turn * 0.18, 0];
    setCarPosition([nextX, carPosition[1], nextZ]);
    setCarRotation(nextRotation);

    const time = ((performance.now() - raceStartTime) / 1000).toFixed(1);
    setHud({ speed: Math.round(speed * 12), gear: forward > 0 ? 3 : 1, nitro: 100, lap: 1, position: 1, raceTime: time });

    const cameraPosition = new Vector3();
    const targetPosition = new Vector3(nextX, carPosition[1] + 1.2, nextZ);
    if (cameraMode === 'chase') {
      cameraPosition.set(nextX, 4.2, nextZ + 8);
    } else {
      cameraPosition.set(nextX + 8, 6.1, nextZ + 12);
    }
    state.camera.position.lerp(cameraPosition, 0.08);
    state.camera.lookAt(targetPosition);
  });

  return (
    <group ref={sceneRef}>
      <TrackEnvironment track={activeTrack} />
      <Vehicle color={activeCar.color} position={carPosition} rotation={carRotation} />
    </group>
  );
}

export default RaceScene;
