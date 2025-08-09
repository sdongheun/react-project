import "./App.css";
import "./index.css";
import ExtensionsList from "./component/ExtensionsList";
import Header from "./component/Header";
import { useEffect, useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <div className="body">
        <Header
          onToggleTheme={() =>
            setTheme((t) => (t === "light" ? "dark" : "light"))
          }
          theme={theme}
        />
        <ExtensionsList />
      </div>
    </>
  );
}

export default App;
