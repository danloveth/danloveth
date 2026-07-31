export class AIController {
  constructor({ name, difficulty, track }) {
    this.name = name;
    this.difficulty = difficulty;
    this.track = track;
    this.progress = 0;
    this.speed = 0;
    this.rank = 2;
    this.line = this.buildRacingLine(track);
    this.aggression = this.computeAggression(difficulty);
  }

  computeAggression(difficulty) {
    switch (difficulty) {
      case 'easy': return 0.4;
      case 'medium': return 0.6;
      case 'hard': return 0.75;
      case 'expert': return 0.9;
      default: return 0.6;
    }
  }

  buildRacingLine(track) {
    const base = track.length || 3000;
    return Array.from({ length: 16 }, (_, i) => ({
      position: i * (base / 16),
      targetSpeed: 80 + Math.random() * 70,
      nitroZone: i % 5 === 0,
    }));
  }

  update(dt) {
    this.progress += dt * (Math.min(1, this.aggression + Math.random() * 0.15) * 20);
    if (this.progress > (this.track.length || 3000)) {
      this.progress -= this.track.length || 3000;
    }
    const nextPoint = this.line[Math.floor((this.progress / (this.track.length || 3000)) * this.line.length)];
    this.speed = nextPoint?.targetSpeed || 100;
  }
}
