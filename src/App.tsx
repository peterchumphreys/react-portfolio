import { useState, useEffect } from 'react'
import './App.css'
import './styles/global.css'
import './styles/buttons.css'
import './styles/typography.css'
import './styles/animations.css'
import Hero from './components/Hero/Hero';
import Nav from './components/Nav/Nav';
import { ThemeProvider } from './context/ThemeContext'
import Container from './components/Container/Container'
import AboutMe from './components/AboutMe/AboutMe'
import MySkills from './components/MySkills/MySkills'
import MyWork from './components/MyWork/MyWork'
import ContactMe from './components/ContactMe/ContactMe'
import Footer from './components/Footer/Footer'
import Experience from './components/Experience/Experience'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './components/Home/Home'
import Project from './components/Project/Project'

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [disableScroll, setDisableScroll] = useState(false);

  //TODO: Get rid of this
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }, [])


  if (isLoading) {
    return (<div id="hero" className='section-bg'><span className="loader"></span></div>)
  }
  return (
    <ThemeProvider>
      <Container>
        <Nav />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects">
              <Route path=":id" element={<Project />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Container>
    </ThemeProvider>
  )
}

export default App
