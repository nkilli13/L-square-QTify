import { useState } from 'react';
import './FeedbackDialog.css';

function FeedbackDialog({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) {
    return null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    onClose();
  }

  return (
    <div className="dialog-backdrop" onMouseDown={handleClose}>
      <section
        aria-labelledby="feedback-title"
        aria-modal="true"
        className="feedback-dialog"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Close feedback dialog"
          className="feedback-dialog__close"
          onClick={handleClose}
          type="button"
        >
          ×
        </button>
        {submitted ? (
          <div className="feedback-dialog__success" role="status">
            <h2 id="feedback-title">Thanks for your feedback!</h2>
            <p>We appreciate you helping us make Qtify better.</p>
            <button className="feedback-dialog__submit" onClick={handleClose} type="button">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 id="feedback-title">Give Feedback</h2>
            <label htmlFor="feedback-message">How can we make Qtify better?</label>
            <textarea
              autoFocus
              id="feedback-message"
              minLength="3"
              placeholder="Share your thoughts..."
              required
              rows="4"
            />
            <button className="feedback-dialog__submit" type="submit">
              Submit feedback
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export default FeedbackDialog;
