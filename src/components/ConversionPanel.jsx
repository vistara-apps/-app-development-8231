import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, Settings, ArrowRight, Sparkles } from 'lucide-react'
import Button from './Button'

const ConversionPanel = ({ files, onConvert, userTier }) => {
  const [selectedFile, setSelectedFile] = useState('')
  const [targetFormat, setTargetFormat] = useState('')
  const [aiEnhancement, setAiEnhancement] = useState('none')

  const formatOptions = {
    'PDF': ['DOCX', 'TXT', 'JPG', 'PNG'],
    'DOCX': ['PDF', 'TXT', 'HTML'],
    'TXT': ['PDF', 'DOCX', 'HTML'],
    'JPG': ['PNG', 'GIF', 'BMP', 'WEBP', 'PDF'],
    'JPEG': ['PNG', 'GIF', 'BMP', 'WEBP', 'PDF'],
    'PNG': ['JPG', 'GIF', 'BMP', 'WEBP', 'PDF'],
    'GIF': ['JPG', 'PNG', 'BMP', 'WEBP'],
    'BMP': ['JPG', 'PNG', 'GIF', 'WEBP'],
    'SVG': ['PNG', 'JPG', 'PDF'],
    'WEBP': ['JPG', 'PNG', 'GIF', 'BMP'],
    'MP4': ['AVI', 'MOV', 'MKV', 'MP3'],
    'AVI': ['MP4', 'MOV', 'MKV'],
    'MOV': ['MP4', 'AVI', 'MKV'],
    'MKV': ['MP4', 'AVI', 'MOV'],
    'MP3': ['WAV', 'FLAC', 'MP4'],
    'WAV': ['MP3', 'FLAC'],
    'FLAC': ['MP3', 'WAV']
  }

  const aiEnhancementOptions = [
    { value: 'none', label: 'No Enhancement', description: 'Standard conversion' },
    { value: 'basic', label: 'Basic AI', description: 'Quality optimization', premium: false },
    { value: 'advanced', label: 'Advanced AI', description: 'OCR + Smart formatting', premium: true },
    { value: 'premium', label: 'Premium AI', description: 'Full AI enhancement suite', premium: true }
  ]

  const selectedFileData = files.find(f => f.fileId === selectedFile)
  const availableFormats = selectedFileData ? formatOptions[selectedFileData.originalFormat] || [] : []

  const handleConvert = () => {
    if (selectedFile && targetFormat) {
      onConvert(selectedFile, targetFormat, aiEnhancement)
      setSelectedFile('')
      setTargetFormat('')
      setAiEnhancement('none')
    }
  }

  const isAiOptionDisabled = (option) => {
    return option.premium && userTier === 'free'
  }

  return (
    <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Settings className="w-5 h-5 text-accent" />
        <h2 className="text-xl font-semibold text-text-primary dark:text-dark-text">
          Conversion Settings
        </h2>
      </div>

      <div className="space-y-6">
        {/* File Selection */}
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2">
            Select File to Convert
          </label>
          <select
            value={selectedFile}
            onChange={(e) => {
              setSelectedFile(e.target.value)
              setTargetFormat('')
            }}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-text-primary dark:text-dark-text focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            <option value="">Choose a file...</option>
            {files.filter(f => f.status === 'uploaded').map(file => (
              <option key={file.fileId} value={file.fileId}>
                {file.originalFileName} ({file.originalFormat})
              </option>
            ))}
          </select>
        </div>

        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2">
            Convert To
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {availableFormats.map(format => (
              <motion.button
                key={format}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTargetFormat(format)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  targetFormat === format
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-text-primary dark:text-dark-text'
                }`}
              >
                <div className="font-medium">{format}</div>
              </motion.button>
            ))}
          </div>
          {availableFormats.length === 0 && selectedFileData && (
            <p className="text-sm text-text-secondary dark:text-dark-text/70 mt-2">
              No conversion options available for this file type.
            </p>
          )}
        </div>

        {/* AI Enhancement */}
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-dark-text mb-2">
            AI Enhancement Level
          </label>
          <div className="space-y-2">
            {aiEnhancementOptions.map(option => (
              <motion.button
                key={option.value}
                whileHover={!isAiOptionDisabled(option) ? { scale: 1.02 } : {}}
                onClick={() => !isAiOptionDisabled(option) && setAiEnhancement(option.value)}
                disabled={isAiOptionDisabled(option)}
                className={`w-full p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                  aiEnhancement === option.value
                    ? 'border-accent bg-accent/10'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                } ${
                  isAiOptionDisabled(option) 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sparkles className={`w-4 h-4 ${
                      aiEnhancement === option.value ? 'text-accent' : 'text-gray-400'
                    }`} />
                    <span className={`font-medium ${
                      aiEnhancement === option.value 
                        ? 'text-accent' 
                        : 'text-text-primary dark:text-dark-text'
                    }`}>
                      {option.label}
                    </span>
                    {option.premium && (
                      <span className="px-2 py-1 text-xs bg-gradient-to-r from-accent to-primary text-white rounded-full">
                        PRO
                      </span>
                    )}
                  </div>
                </div>
                <p className={`text-sm mt-1 ${
                  aiEnhancement === option.value 
                    ? 'text-accent/80' 
                    : 'text-text-secondary dark:text-dark-text/70'
                }`}>
                  {option.description}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Convert Button */}
        <Button
          variant="accent"
          className="w-full"
          onClick={handleConvert}
          disabled={!selectedFile || !targetFormat}
        >
          <Zap className="w-4 h-4 mr-2" />
          Convert File
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>

        {userTier === 'free' && (
          <div className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 rounded-lg p-4">
            <p className="text-sm text-text-primary dark:text-dark-text">
              <span className="font-medium">Free Plan:</span> 5 conversions per day, basic quality.
              <br />
              <span className="text-accent font-medium cursor-pointer hover:underline">
                Upgrade to Pro
              </span> for unlimited conversions and AI enhancements.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ConversionPanel