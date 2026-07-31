import { useMemo } from 'react';
import { vehicles } from '../vehicles/vehicles.js';
import { tracks } from '../tracks/tracks.js';
import ResultsScreen from './ResultsScreen.jsx';

const modes = [
  { id: 'quick-race', label: 'Quick Race' },
  { id: 'championship', label: 'Championship' },
  { id: 'time-trial', label: 'Time Trial' },
  { id: 'free-drive', label: 'Free Drive' },
];

function UI({ mode, setMode, activeCar, setActiveCar, activeTrack, setActiveTrack, hud, gameState, setGameState, managers }) {
  const activeMode = useMemo(() => modes.find((item) => item.id === mode), [mode]);

  return (
    <div className="ui-root">
      {gameState.results ? (
        <ResultsScreen results={gameState.results} onRestart={() => setGameState({ raceActive: false, paused: false, results: null })} />
      ) : null}
      <div className="panel menu-panel">
        <div className="section-title">Race Dashboard</div>
        <div className="mode-list">
          {modes.map((item) => (
            <button key={item.id} className={`mode-button ${mode === item.id ? 'active' : ''}`} onClick={() => setMode(item.id)}>{item.label}</button>
          ))}
        </div>
        <div className="section-title">Vehicle Selection</div>
        <div className="car-list">
          {vehicles.map((car) => (
            <button key={car.id} className={`car-button ${activeCar.id === car.id ? 'active' : ''}`} onClick={() => setActiveCar(car)}>{car.name}</button>
          ))}
        </div>
        <div className="section-title">Track Selection</div>
        <div className="track-list">
          {tracks.map((track) => (
            <button key={track.id} className={`track-button ${activeTrack.id === track.id ? 'active' : ''}`} onClick={() => setActiveTrack(track)}>{track.name}</button>
          ))}
        </div>
      </div>

      <div className="panel hud-panel">
        <div className="section-title">Race HUD</div>
        <div className="race-hud">
          <div className="small-panel">
            <div className="info-row"><span className="label">Speed</span><span className="value">{hud.speed} km/h</span></div>
            <div className="info-row"><span className="label">Gear</span><span className="value">{hud.gear}</span></div>
            <div className="info-row"><span className="label">Position</span><span className="value">#{hud.position}</span></div>
            <div className="info-row"><span className="label">Lap</span><span className="value">{hud.lap}/3</span></div>
            <div className="info-row"><span className="label">Time</span><span className="value">{hud.raceTime}s</span></div>
          </div>
          <div className="small-panel">
            <span className="label">Nitro Charge</span>
            <div className="progress-bar"><div style={{ width: `${Math.max(0, Math.min(100, hud.nitro))}%` }} /></div>
          </div>
          <div className="small-panel controls-panel">
            <div className="label">Controls</div>
            <div className="info-row"><span>Forward</span><span>W / ↑</span></div>
            <div className="info-row"><span>Reverse</span><span>S / ↓</span></div>
            <div className="info-row"><span>Turn</span><span>A / D / ← / →</span></div>
            <div className="info-row"><span>Boost</span><span>Shift / X</span></div>
            <div className="info-row"><span>Jump</span><span>Space</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UI;
