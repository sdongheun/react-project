import React from "react";
import style from "./ContentBox.module.css";
import Toggle from "./Toggle";

const ContentBox = ({ extension, fetchData }) => {
  if (!extension) return null; // 안전장치
  const { id, name, description, logo, isActive } = extension;
  return (
    <div className={style.box}>
      <div className={style.flex}>
        <img src={logo} alt="사진" className={style.img} />
        <div>
          <h3>{name}</h3>
          <div>{description}</div>
        </div>
      </div>
      <div className={style.spaceBetween}>
        <button className={style.button}>Remove</button>
        <Toggle isActive={isActive} id={id} fetchData={fetchData} />
      </div>
    </div>
  );
};

export default ContentBox;
