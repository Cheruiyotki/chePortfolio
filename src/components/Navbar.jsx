import React from 'react'

export default function Navbar() {
  return (
    <nav className="fixed top-6 right-6 z-50">
      <ul className="flex gap-6 text-gray-400 text-sm md:text-base font-medium">
        <li>
          <a href="#me" className="transition-colors hover:text-cyan-400 focus:outline-none focus:text-blue-400">Home</a>
        </li>
        <li>
          <a href="#about" className="transition-colors hover:text-cyan-300 focus:outline-none focus:text-blue-400">About</a>
        </li>
        <li>
          <a href="#projects" className="transition-colors hover:text-cyan-400 focus:outline-none focus:text-blue-400">Projects</a>
        </li>
        <li>
          <a href="#contact" className="transition-colors hover:text-cyan-400 focus:outline-none focus:text-blue-400">Contact</a>
        </li>
      </ul>
    </nav>
  )
}
