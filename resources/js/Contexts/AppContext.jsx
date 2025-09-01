import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");
    const [lang, setLang] = useState(localStorage.getItem("lang") || "EN");

    useEffect(() => {
        localStorage.setItem("darkMode", darkMode);
    }, [darkMode]);

    useEffect(() => {
        localStorage.setItem("lang", lang);
    }, [lang]);

    return (
        <AppContext.Provider value={{ darkMode, setDarkMode, lang, setLang }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
