import React from 'react'
import { FileText, Image, Video, Music, Archive } from 'lucide-react'

const FloatingFiles = () => {
  const fileIcons = [
    { Icon: FileText, color: 'text-blue-400', delay: 0 },
    { Icon: Image, color: 'text-green-400', delay: 2 },
    { Icon: Video, color: 'text-purple-400', delay: 4 },
    { Icon: Music, color: 'text-yellow-400', delay: 1 },
    { Icon: Archive, color: 'text-red-400', delay: 3 },
    { Icon: FileText, color: 'text-indigo-400', delay: 5 }
  ]

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20 dark:opacity-10">
      {fileIcons.map((item, index) => {
        const { Icon, color, delay } = item
        const left = 10 + (index * 15) % 80
        const top = 10 + (index * 20) % 70
        
        return (
          <div
            key={index}
            className="absolute floating-file"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${delay}s`
            }}
          >
            <Icon className={`w-8 h-8 ${color}`} />
          </div>
        )
      })}
    </div>
  )
}

export default FloatingFiles