function PauseMenu({ onResume, onRestart }) {
  return (
    <div className="panel pause-panel">
      <div className="section-title">Paused</div>
      <button className="ui-button" onClick={onResume}>Resume</button>
      <button className="ui-button" onClick={onRestart}>Restart</button>
    </div>
  );
}

export default PauseMenu;
