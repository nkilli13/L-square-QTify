function LeftNavigationButton({ itemLabel = 'items', onClick }) {
  return (
    <button
      aria-label={`Previous ${itemLabel}`}
      className="carousel-navigation carousel-navigation--left"
      onClick={onClick}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
  );
}

export default LeftNavigationButton;
