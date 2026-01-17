'use client'

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-normal text-black lowercase">design system builder</h1>
            <div className="flex items-center space-x-6 text-sm">
              <button className="flex items-center text-gray-700 hover:text-black">
                Upload
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <a href="#" className="text-gray-700 hover:text-black">About</a>
              <a href="#" className="text-gray-700 hover:text-black">Examples</a>
              <a href="#" className="text-gray-700 hover:text-black">Documentation</a>
              <a href="#" className="text-gray-700 hover:text-black">Resources</a>
            </div>
          </div>
          <button className="text-gray-700 hover:text-black">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

