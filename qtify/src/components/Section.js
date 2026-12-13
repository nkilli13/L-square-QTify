import { useState } from 'react';
import './Section.css';

function Section({ children, title, showToggle = true }) {
  const [showAll, setShowAll] = useState(true);
  const contentId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-content`;
  const collapsed = showToggle ? !showAll : true;
  const content =
    typeof children === 'function' ? children({ collapsed }) : children;

  return (
    <section className="section">
      <div className="section__heading">
        <h2>{title}</h2>
        {showToggle && (
          <button
            aria-controls={contentId}
            aria-expanded={showAll}
            className="section__toggle"
            onClick={() => setShowAll((isShowingAll) => !isShowingAll)}
            type="button"
          >
            {showAll ? 'Collapse' : 'Show All'}
          </button>
        )}
      </div>
      <div className="section__content" id={contentId}>
        {content}
      </div>
    </section>
  );
}

export default Section;
