import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import FileUploadZone from './components/FileUploadZone'
import ConversionPanel from './components/ConversionPanel'
import FileManager from './components/FileManager'
import FloatingFiles from './components/FloatingFiles'
import SubscriptionModal from './components/SubscriptionModal'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [files, setFiles] = useState([])
  const [conversionJobs, setConversionJobs] = useState([])
  const [showSubscription, setShowSubscription] = useState(false)
  const [user] = useState({
    subscriptionTier: 'free',
    storageQuota: 100,
    usedStorage: 25
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleFilesAdded = (newFiles) => {
    const processedFiles = newFiles.map(file => ({
      fileId: crypto.randomUUID(),
      originalFileName: file.name,
      originalFormat: file.name.split('.').pop().toUpperCase(),
      file: file,
      uploadTimestamp: new Date().toISOString(),
      status: 'uploaded',
      size: file.size
    }))
    
    setFiles(prev => [...prev, ...processedFiles])
  }

  const handleConversion = (fileId, targetFormat, aiEnhancement) => {
    const file = files.find(f => f.fileId === fileId)
    if (!file) return

    const jobId = crypto.randomUUID()
    const newJob = {
      jobId,
      fileId,
      sourceFormat: file.originalFormat,
      targetFormat,
      aiEnhancementLevel: aiEnhancement,
      status: 'pending',
      createdAt: new Date().toISOString(),
      progress: 0
    }

    setConversionJobs(prev => [...prev, newJob])

    // Simulate conversion process
    setTimeout(() => {
      setConversionJobs(prev => prev.map(job => 
        job.jobId === jobId ? { ...job, status: 'in_progress', progress: 25 } : job
      ))
    }, 500)

    setTimeout(() => {
      setConversionJobs(prev => prev.map(job => 
        job.jobId === jobId ? { ...job, progress: 75 } : job
      ))
    }, 1500)

    setTimeout(() => {
      setConversionJobs(prev => prev.map(job => 
        job.jobId === jobId ? { 
          ...job, 
          status: 'completed', 
          progress: 100,
          completedAt: new Date().toISOString(),
          resultUrl: `/converted/${file.originalFileName.replace(/\.[^/.]+$/, '')}.${targetFormat.toLowerCase()}`
        } : job
      ))
      
      setFiles(prev => prev.map(f => 
        f.fileId === fileId ? { 
          ...f, 
          status: 'completed',
          convertedFormat: targetFormat,
          convertedFileName: `${file.originalFileName.replace(/\.[^/.]+$/, '')}.${targetFormat.toLowerCase()}`
        } : f
      ))
    }, 3000)
  }

  const handleDeleteFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.fileId !== fileId))
    setConversionJobs(prev => prev.filter(j => j.fileId !== fileId))
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-dark-bg transition-colors duration-300">
      <FloatingFiles />
      
      <div className="relative z-10">
        <Header 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          user={user}
          onUpgrade={() => setShowSubscription(true)}
        />
        
        <main className="container mx-auto px-6 py-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-text-primary dark:text-dark-text mb-4">
              Universal Document Converter
            </h1>
            <p className="text-xl text-text-secondary dark:text-dark-text/70 mb-8">
              Supercharged by AI. Convert any file format with precision and intelligence.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <FileUploadZone onFilesAdded={handleFilesAdded} />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <ConversionPanel 
                files={files}
                onConvert={handleConversion}
                userTier={user.subscriptionTier}
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <FileManager 
              files={files}
              conversionJobs={conversionJobs}
              onDeleteFile={handleDeleteFile}
            />
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {showSubscription && (
          <SubscriptionModal onClose={() => setShowSubscription(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App