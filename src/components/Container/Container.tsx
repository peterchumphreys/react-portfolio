import { ReactNode, useContext } from "react"
import { ThemeContext } from "../../context/ThemeContext";

type ContainerProps = {
  children: ReactNode
}

const Container = ({children}: ContainerProps) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`app ${theme === "light" ? 'light' : ''}`}>
      {
        children
      }
    </div>
  )
}

export default Container