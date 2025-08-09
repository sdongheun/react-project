import React, { useState } from "react";
import style from "./Main.module.css";

const Main = ({ filter, setFilter }) => {
  const options = ["All", "Active", "Inactive"];

  return (
    <div className={style.topMargin}>
      <div className={`${style.flex} ${style.bottomMargin}`}>
        <h1>Extensions List</h1>
        <div className={style.flex}>
          {options.map((option) => {
            return (
              <div
                key={option}
                className={`${style.border} ${
                  filter === option ? style.select : ""
                }`}
                onClick={() => {
                  setFilter(option);
                }}
              >
                {option}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Main;
