import React, { useState } from "react";
import style from "./Toggle.module.css";

const Toggle = ({ id, isActive, fetchData }) => {
  const [active, setActive] = useState(isActive);

  function changeData() {
    fetch(`http://localhost:3001/extensions/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        isActive: !active,
      }),
    }).then((res) => {
      if (res.ok) {
        setActive(!active);
        fetchData();
      }
    });
  }
  return (
    <div>
      <label className={style.toggle}>
        <input
          type="checkbox"
          checked={active}
          onChange={changeData}
          className={style.checkbox}
        ></input>
        <span className={style.switch}></span>
      </label>
    </div>
  );
};

export default Toggle;
