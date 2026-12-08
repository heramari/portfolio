import Header from './header.jsx'
import Tabs from './tabs.jsx'
import AboutMe from './AboutMe.jsx'
import Projects from './Projects.jsx'
import Experiences from './Experiences.jsx'

function App() {
  return (
    <>
      <Header />
      <Tabs />

      <main>
        <AboutMe />
        <Projects />
        <Experiences />
      </main>
    </>
  );
}

export default App