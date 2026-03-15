function HorizonSlider({ horizon, setHorizon }) {
  return (
    <div className="slider">
      <label>Forecast Horizon: {horizon}h</label>

      <input
        type="range"
        min="0"
        max="48"
        value={horizon}
        onChange={(e) =>
          setHorizon(Number(e.target.value))
        }
      />
    </div>
  );
}

export default HorizonSlider;