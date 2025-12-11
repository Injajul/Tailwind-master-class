import React from 'react'
import useTheme from "./useTheme"
export default function ThemeToggleBTN() {
    const {theme , toggleTheme} = useTheme()
  return (
    <button onClick={toggleTheme}
    className='px-4 py-2 bg-card text-text border border-border rounded-lg'>
        {theme==="light"? "Switch To Dark": "Switch to Light"}
    </button>
  )
}
