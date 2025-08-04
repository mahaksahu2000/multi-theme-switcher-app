import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow-md z-50 p-4 flex justify-between items-center">
       <img className="w-10"
                 src='https://tse3.mm.bing.net/th/id/OIP.U05-iLfoBvsA6d6tVaWeCAHaE8?pid=Api&P=0&h=180'></img>
      <div className="font-bold text-xl">Theme Switcher</div>
      <nav className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
        <select 
          value={theme}
          onChange={(e) => setTheme(e.target.value as any)}
          className="ml-4 p-2 rounded border"
        >
          <option value="theme1">Theme 1</option>
          <option value="theme2">Theme 2</option>
          <option value="theme3">Theme 3</option>
        </select>
      </nav>
    </header>
  );
};

export default Header;
