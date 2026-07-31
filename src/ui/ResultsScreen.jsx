function ResultsScreen({ results, onRestart }) {
  return (
    <div className="panel results-panel">
      <div className="section-title">Race Results</div>
      <div className="stats-table">
        <div className="stats-item"><span>Final Time</span><span>{results.time.toFixed(2)}s</span></div>
        <div className="stats-item"><span>Position</span><span>{results.positions.find((item) => item.name === 'Player')?.position || 1}</span></div>
      </div>
      <div className="section-title">Leaderboard</div>
      <div className="small-panel">
        {results.positions.map((entry) => (
          <div key={entry.name} className="info-row">
            <span className="label">{entry.position}. {entry.name}</span>
            <span className="value">{entry.laps} laps</span>
          </div>
        ))}
      </div>
      <button className="ui-button" onClick={onRestart}>Restart Race</button>
    </div>
  );
}

export default ResultsScreen;
