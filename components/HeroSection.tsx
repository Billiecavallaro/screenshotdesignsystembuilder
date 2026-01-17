'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

interface HeroSectionProps {
  onImageUpload: (imageData: string) => void
  uploadedImage: string | null
}

export default function HeroSection({ onImageUpload, uploadedImage }: HeroSectionProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(uploadedImage)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        const imageData = reader.result as string
        setImagePreview(imageData)
        onImageUpload(imageData)
      }
      reader.readAsDataURL(file)
    }
  }, [onImageUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    multiple: false
  })

  return (
    <div className="flex-1 relative bg-gradient-to-br from-[#87CEEB] via-[#B0E0E6] to-[#ADD8E6] min-h-full">
      {/* Cloud-like patterns */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-xl"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-white rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-40 w-40 h-40 bg-white rounded-full blur-xl"></div>
      </div>

      <div className="relative z-10 p-12 h-full flex flex-col">
        <div className="mb-8">
          <p className="text-white text-lg font-light">
            Build your design system from a screenshot™
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center">
          {imagePreview ? (
            <div className="relative">
              <img 
                src={imagePreview} 
                alt="Uploaded design" 
                className="max-w-full max-h-[60vh] rounded-lg shadow-2xl"
              />
              <button
                onClick={() => {
                  setImagePreview(null)
                  onImageUpload('')
                }}
                className="absolute top-4 right-4 bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-100 transition"
              >
                Remove
              </button>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-4 border-dashed border-white rounded-xl p-16 cursor-pointer transition-all ${
                isDragActive ? 'bg-white/20 scale-105' : 'bg-white/10 hover:bg-white/15'
              }`}
            >
              <input {...getInputProps()} />
              <div className="text-center text-white">
                <svg className="mx-auto h-16 w-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {isDragActive ? (
                  <p className="text-xl">Drop your screenshot here...</p>
                ) : (
                  <>
                    <p className="text-xl mb-2">Drag & drop a screenshot</p>
                    <p className="text-sm opacity-90">or click to browse</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-auto">
          <h1 className="text-7xl font-light text-white lowercase">design system builder</h1>
        </div>
      </div>
    </div>
  )
}

