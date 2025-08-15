// Footer.jsx
import React from 'react'

const Footer = () => {
  return (
    <footer className="bottom-0 bg-gray-900 text-gray-400 py-3 md:py-6 mt-[160px] md:mt-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} <span className="text-green-500 font-semibold">PassOp</span>. All rights reserved.
        </p>
        
        <div className="flex space-x-4">
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <path d="M12 0C5.37 0 0 5.373...z" /> {/* you can paste full path here or use a GitHub icon font */}
            </svg>
          </a>
          <a href="mailto:youremail@example.com" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
