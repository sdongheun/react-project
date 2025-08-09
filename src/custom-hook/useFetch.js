import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setExtensions] = useState([]);

  const fetchData = () => {
    fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return setExtensions(data);
      })
      .catch((err) => console.error("에러:", err));
  };
  useEffect(() => {
    fetchData();
  }, [url]);
  return [data, fetchData];
};

export default useFetch;
