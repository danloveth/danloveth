import { createPhysicsCar } from '../physics/CarPhysics.js';
import { AIController } from '../ai/AIController.js';

export class GameManager {
  constructor() {
    this.state = {
      mode: 'quick-race',
      difficulty: 'medium',
      playerCar: null,
      opponents: [],
      track: null,
      time: 0,
      lapCount: 3,
      raceStarted: false,
      results: null,
    };
  }

  initRace({ playerCar, track, difficulty, onRaceEnd }) {
    this.state.playerCar = playerCar;
    this.state.track = track;
    this.state.difficulty = difficulty;
    this.state.time = 0;
    this.state.raceStarted = true;
    this.state.results = null;
    this.state.opponents = this.createOpponents(track, difficulty);
    this.onRaceEnd = onRaceEnd;
  }

  createOpponents(track, difficulty) {
    const levels = ['easy', 'medium', 'hard', 'expert'];
    const ranking = levels.indexOf(difficulty);
    return [
      new AIController({ name: 'Drift King', difficulty: levels[Math.max(0, ranking - 1)], track }),
      new AIController({ name: 'Blade Rider', difficulty: levels[ranking], track }),
      new AIController({ name: 'Turbo Nova', difficulty: levels[Math.min(3, ranking + 1)], track }),
    ];
  }

  update(dt) {
    if (!this.state.raceStarted) return;
    this.state.time += dt;
    this.state.opponents.forEach((opponent) => opponent.update(dt));
    if (this.state.time > this.state.lapCount * 120) {
      this.finishRace();
    }
  }

  finishRace() {
    this.state.raceStarted = false;
    this.state.results = {
      time: this.state.time,
      positions: [
        { name: 'Player', position: 1, laps: this.state.lapCount },
        ...this.state.opponents.map((opponent, index) => ({ name: opponent.name, position: index + 2, laps: this.state.lapCount })),
      ],
    };
    if (this.onRaceEnd) this.onRaceEnd(this.state.results);
  }

  resetRace() {
    this.state.raceStarted = false;
    this.state.results = null;
  }
}
