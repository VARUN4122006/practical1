import Header from './assets/components/Header'
import Portfolio, { Contact, Projects } from './assets/components/Portfolio'
import About from './assets/components/about'
import Footer from './assets/components/footer'
import { Route, Routes } from 'react-router-dom'
import './App.css'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

const profile = {
  name: 'Varun',
  role: 'Frontend Developer',
  intro: 'I build thoughtful, responsive web experiences with React, JavaScript, and a sharp eye for detail.',
  email: 'varun@example.com',
}

const skills = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'Git','github']

const projects = [
  {
    number: '01',
    title: 'Studio Landing Page',
    description: 'A polished responsive landing page built around a clean visual system and strong calls to action.',
    stack: 'React · CSS',
  },
  {
    number: '02',
    title: 'Task Dashboard',
    description: 'A focused productivity interface for organising tasks, priorities, and daily progress.',
    stack: 'React · JavaScript',
  },
  {
    number: '03',
    title: 'Product Showcase',
    description: 'A fast, mobile-friendly product experience with reusable cards and simple navigation.',
    stack: 'React · Responsive UI',
  },
]

function App() {
  return (
    <div className="app-shell">
      <Header brand={`${profile.name}.`} navItems={navItems} />
      <Routes>
        <Route path="/" element={<Portfolio profile={profile} skills={skills} projects={projects} />} />
        <Route path="/about" element={<About profile={profile} skills={skills} />} />
        <Route path="/projects" element={<Projects projects={projects} />} />
        <Route path="/contact" element={<Contact profile={profile} />} />
        <Route path="*" element={<Portfolio profile={profile} skills={skills} projects={projects} />} />
      </Routes>
      <Footer name={profile.name} email={profile.email} />
    </div>
  )
}

export default App
