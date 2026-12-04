import { Link } from 'react-router-dom'

const features = [
  { icon: '🌦', title: 'Live Weather', text: 'Search any city and see current conditions plus a 5-day forecast.', to: '/weather' },
  { icon: '✅', title: 'To-Do List', text: 'Add, complete and delete tasks. Saved in your browser.', to: '/todo' },
  { icon: '📬', title: 'Contact Form', text: 'Form with real-time JavaScript validation.', to: '/contact' },
]

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Everything you need, <span>one hub.</span></h1>
        <p>A responsive React app made with HTML, CSS, JavaScript, React Hooks, API integration and routing.</p>
        <Link to="/weather" className="btn">Check the weather →</Link>
      </section>
      <section className="grid">
        {features.map(f => (
          <Link key={f.title} to={f.to} className="card">
            <div className="icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
