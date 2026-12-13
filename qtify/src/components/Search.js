function Search({ onChange, value }) {
  return (
    <label className="search-box">
      <span className="visually-hidden">Search albums</span>
      <input
        aria-label="Search albums"
        type="search"
        placeholder="Search a song or album"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <span className="search-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
      </span>
    </label>
  );
}

export default Search;
