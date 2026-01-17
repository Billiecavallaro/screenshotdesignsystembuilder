'use client'

interface DesignSystem {
  colors?: string[]
  typography?: {
    primary: string
    sizes: string[]
  }
  spacing?: number[]
  components?: string[]
}

interface DesignSystemDisplayProps {
  designSystem: DesignSystem | null
}

export default function DesignSystemDisplay({ designSystem }: DesignSystemDisplayProps) {
  if (!designSystem) {
    return (
      <div className="w-1/3 bg-[#FF6B35] min-h-full p-8 flex flex-col items-center justify-center">
        <div className="bg-white rounded-lg px-6 py-3 mb-6">
          <span className="text-black font-bold uppercase text-sm">Ready</span>
        </div>
        <p className="text-white text-xl mb-12 text-center">
          Upload a screenshot to extract your design system
        </p>
        <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center opacity-50">
          <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div className="w-1/3 bg-[#FF6B35] min-h-full p-8 flex flex-col">
      <div className="bg-white rounded-lg px-6 py-3 mb-6 self-start">
        <span className="text-black font-bold uppercase text-sm">Design System</span>
      </div>
      
      <div className="flex-1 space-y-8">
        {/* Colors Section */}
        {designSystem.colors && designSystem.colors.length > 0 && (
          <div>
            <h3 className="text-white text-xl mb-4">Colors</h3>
            <div className="grid grid-cols-2 gap-3">
              {designSystem.colors.map((color, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className="w-16 h-16 rounded-lg border-2 border-white shadow-lg"
                    style={{ backgroundColor: color }}
                  ></div>
                  <span className="text-white text-sm font-mono">{color}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Typography Section */}
        {designSystem.typography && (
          <div>
            <h3 className="text-white text-xl mb-4">Typography</h3>
            <div className="space-y-2">
              <p className="text-white text-sm">Font: {designSystem.typography.primary}</p>
              <div className="space-y-1">
                {designSystem.typography.sizes.map((size, index) => (
                  <p key={index} style={{ fontSize: size }} className="text-white">
                    Sample text at {size}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Components Section */}
        {designSystem.components && designSystem.components.length > 0 && (
          <div>
            <h3 className="text-white text-xl mb-4">Components</h3>
            <div className="grid grid-cols-1 gap-2">
              {designSystem.components.map((component, index) => (
                <div
                  key={index}
                  className="bg-white/20 rounded-lg px-4 py-2 text-white text-sm"
                >
                  {component}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spacing Section */}
        {designSystem.spacing && designSystem.spacing.length > 0 && (
          <div>
            <h3 className="text-white text-xl mb-4">Spacing</h3>
            <div className="space-y-2">
              {designSystem.spacing.map((spacing, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className="bg-white rounded"
                    style={{ width: `${spacing}px`, height: '8px' }}
                  ></div>
                  <span className="text-white text-sm">{spacing}px</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <button className="mt-8 bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition w-full">
        Export Design System
      </button>
    </div>
  )
}

