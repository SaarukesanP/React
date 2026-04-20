import { createContext, useContext, useState } from "react"

// create theme context
const ThemeContext = createContext()

// theme provider component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// Custom hoook to use theme
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within the ThemeProvider')
  }

  return context;
}

function ThemeToggleButton() {
  const { theme, toggleTheme, isDark } = useTheme()
  return (
    <button onClick={toggleTheme}>{isDark ? '🌙' : '☀️'}</button>
  )
}

function ThemeCard({title, children}){
  const {isDark} = useTheme()

  return (
    <div className={`${isDark ? 'bg-dark-600 text-white' : 'bg-white text-gray-800'}`}>
      <h3>{title}</h3>
      <div>{children}</div>

    </div>
  )
}

function ThemeToggler() {
  return (
    <div>
      <ThemeToggleButton />
    </div>
  )
}

export default ThemeToggler