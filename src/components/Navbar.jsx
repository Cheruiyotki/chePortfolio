import React from 'react'

export default function Navbar() {
  return (
    <nav className="fixed top-6 right-6 z-50">
      <ul className="flex gap-6 text-white text-sm md:text-base font-medium">
        <li>
          <a href="#me" className="transition-colors hover:text-blue-400 focus:outline-none focus:text-blue-400">me</a>
        </li>
        <li>
          <a href="#about" className="transition-colors hover:text-blue-400 focus:outline-none focus:text-blue-400">about</a>
        </li>
        <li>
          <a href="#projects" className="transition-colors hover:text-blue-400 focus:outline-none focus:text-blue-400">projects</a>
        </li>
        <li>
          <a href="#contact" className="transition-colors hover:text-blue-400 focus:outline-none focus:text-blue-400">contact</a>
        </li>
      </ul>
    </nav>
  )
}
