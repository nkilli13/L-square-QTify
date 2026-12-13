function RightNavigationButton({ itemLabel = 'items', onClick }) {
  return (
    <button
      aria-label={`Next ${itemLabel}`}
      className="carousel-navigation carousel-navigation--right"
      onClick={onClick}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  );
}

export default RightNavigationButton;
