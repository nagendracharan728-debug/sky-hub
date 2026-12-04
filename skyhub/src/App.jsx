import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Weather from './pages/Weather.jsx'
import Todo from './pages/Todo.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const link = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')
  return (
    <>
      <header className="navbar">
        <span className="logo">☁ SkyHub</span>
        <nav>
          <NavLink to="/" className={link} end>Home</NavLink>
          <NavLink to="/weather" className={link}>Weather</NavLink>
          <NavLink to="/todo" className={link}>To-Do</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h2 className="page">404 – Page not found</h2>} />
        </Routes>
      </main>
      <footer className="footer">Built during the Next Gen Software Hub Frontend Internship</footer>
    </>
  )
}
