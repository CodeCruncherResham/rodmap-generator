import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");

  return (
    <AppContext.Provider value={{ goal, setGoal, level, setLevel }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);