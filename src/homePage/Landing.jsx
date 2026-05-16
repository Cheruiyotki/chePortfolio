import React from 'react'
import Navbar from '../components/Navbar'

export default function Landing() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center bg-textured-dark-green">
        <h1 className="text-white text-5xl md:text-7xl drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] font-extrabold tracking-wide select-none">
          wilborn kipkoech
        </h1>
      
      </main>
    </>
  )
}
