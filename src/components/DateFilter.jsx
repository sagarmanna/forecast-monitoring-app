function DateFilter({ start, end, setStart, setEnd }) {
  return (
    <div className="filter">
      <div>
        <label>Start Time</label>
        <input
          type="datetime-local"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />
      </div>

      <div>
        <label>End Time</label>
        <input
          type="datetime-local"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />
      </div>
    </div>
  );
}

export default DateFilter;