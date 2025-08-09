import React from "react";
import style from "./Header.module.css";
const Header = ({ onToggleTheme, theme }) => {
  return (
    <>
      <div className={`borderBox shadowBox ${style.flex}`}>
        <img src="/images/logo.svg" alt="" />
        <button
          onClick={onToggleTheme}
          className={`borderBox ${style.box}`}
          aria-label="toggle theme"
        >
          <img
            src={
              theme === "light"
                ? "/images/icon-moon.svg"
                : "/images/icon-sun.svg"
            }
            alt=""
          />
        </button>
      </div>
    </>
  );
};

export default Header;
