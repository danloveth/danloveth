import { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Sky, OrbitControls } from '@react-three/drei';
import RaceScene from './scenes/RaceScene.jsx';
import UI from './ui/UI.jsx';
import { GameManager } from './managers/GameManager.js';
import { vehicles } from './vehicles/vehicles.js';
import { tracks } from './tracks/tracks.js';

const gameManager = new GameManager();

document.body.style.margin = '0';
document.body.style.overflow = 'hidden';

function App() {
  const [mode, setMode] = useState('quick-race');
  const [activeCar, setActiveCar] = useState(vehicles[0]);
  const [activeTrack, setActiveTrack] = useState(tracks[0]);
  const [hud, setHud] = useState({
    speed: 0,
    gear: 1,
    nitro: 100,
    lap: 1,
    position: 1,
    raceTime: 0,
  });
  const [gameState, setGameState] = useState({
    raceActive: false,
    paused: false,
    results: null,
  });

  const managers = useMemo(() => ({
    gameManager,
  }), []);

  return (
    <div className="game-shell">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 6, 12], fov: 50 }}>
        <color attach="background" args={['#0b111f']} />
        <ambientLight intensity={0.45} />
        <directionalLight castShadow position={[10, 20, 15]} intensity={1.1} shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
        <Sky sunPosition={[100, 20, 100]} distance={450000} />
        <OrbitControls enabled={false} />
        <Physics gravity={[0, -30, 0]} allowSleep>
          <RaceScene
            activeCar={activeCar}
            activeTrack={activeTrack}
            gameState={gameState}
            setHud={setHud}
            setGameState={setGameState}
            managers={managers}
            onRaceEnd={(results) => setGameState((prev) => ({ ...prev, results, raceActive: false }))}
          />
        </Physics>
      </Canvas>

      <UI
        mode={mode}
        setMode={setMode}
        activeCar={activeCar}
        setActiveCar={setActiveCar}
        activeTrack={activeTrack}
        setActiveTrack={setActiveTrack}
        hud={hud}
        gameState={gameState}
        setGameState={setGameState}
        managers={managers}
      />
    </div>
  );
}

export default App;
