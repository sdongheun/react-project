import ContentBox from "./ContentBox";
import Main from "./Main";
import style from "./ExtensionsList.module.css";
import useFetch from "../custom-hook/useFetch";
import { useState } from "react";

const ExtensionsList = () => {
  const [extensions, fetchData] = useFetch("http://localhost:3001/extensions");
  const [filter, setFilter] = useState("All");
  const filtered = extensions.filter((ext) => {
    if (filter === "All") return true;
    if (filter === "Active") return ext.isActive;
    if (filter === "Inactive") return !ext.isActive;
  });
  return (
    <>
      <Main filter={filter} setFilter={setFilter} />;
      <div className={style.flexColums}>
        {filtered.map((ext) => {
          return (
            <ContentBox key={ext.id} extension={ext} fetchData={fetchData} />
          );
        })}
      </div>
    </>
  );
};

export default ExtensionsList;
