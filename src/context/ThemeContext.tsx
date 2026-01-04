import { createContext, ReactNode, useEffect, useState } from "react"

interface ThemeContextType {
  theme: string,
  toggleTheme: () => void
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  toggleTheme: () => {}
});

type ThemeProviderProps = {
  children?: ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme
      }}
    >
      { children }
    </ThemeContext.Provider>)

}