function FeedbackButton({ onClick }) {
  return (
    <button className="feedback-button" onClick={onClick} type="button">
      Give Feedback
    </button>
  );
}

export default FeedbackButton;
