import './Navbar.css';
import Logo from './Logo';
import Search from './Search';
import FeedbackButton from './FeedbackButton';

function Navbar({ onFeedbackClick, onSearchChange, searchValue }) {
  return (
    <header className="navbar">
      <Logo />
      <Search onChange={onSearchChange} value={searchValue} />
      <FeedbackButton onClick={onFeedbackClick} />
    </header>
  );
}

export default Navbar;
