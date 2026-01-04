import { useContext, useState } from "react";
import "./DarkLightToggle.css"
import { ThemeContext } from "../../context/ThemeContext";

const DarkLightToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <label className={`switch ${theme === "light" ? "light" : "dark"}`}>
        <input
          type="checkbox"
          checked={theme === 'dark'}
          onChange={() => toggleTheme()}
          />
        <span className="slider round"></span>
      </label>
    </div>
  )
}

export default DarkLightToggle