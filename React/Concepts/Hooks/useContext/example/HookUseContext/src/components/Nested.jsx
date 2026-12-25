import { useContext } from 'react';
import ThemeContext from '../store/store';
import { buttonLarge_dark, buttonLarge_light } from '../styling/button-large';

const Nested = () => {

  const theme = useContext(ThemeContext);
  const styling = theme === "dark" ? buttonLarge_dark : buttonLarge_light;
  console.log('Theme in Nested Component:', theme);
  return (
    <div>
      <h2>Nested Component</h2>
      <button style={styling}>Current Theme: {theme}</button>
    </div>
  );
}

export default Nested;