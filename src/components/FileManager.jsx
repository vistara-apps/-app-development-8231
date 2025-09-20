import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { File, Download, Trash2, Clock, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import Button from './Button'

const FileManager = ({ files, conversionJobs, onDeleteFile }) => {
  const getFileStatus = (file) => {
    const job = conversionJobs.find(j => j.fileId === file.fileId)
    if (job) {
      return {
        status: job.status,
        progress: job.progress || 0,
        targetFormat: job.targetFormat
      }
    }
    return { status: file.status, progress: 100 }
  }

  const StatusIcon = ({ status }) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'in_progress':
        return <Loader className="w-4 h-4 text-blue-500 animate-spin" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return <File className="w-4 h-4 text-gray-500" />
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleDownload = (file) => {
    // Simulate file download
    const link = document.createElement('a')
    link.href = '#'
    link.download = file.convertedFileName || file.originalFileName
    link.click()
  }

  if (files.length === 0) {
    return (
      <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-8 text-center">
        <File className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-text-primary dark:text-dark-text mb-2">
          No files uploaded yet
        </h3>
        <p className="text-text-secondary dark:text-dark-text/70">
          Upload some files to get started with conversions
        </p>
      </div>
    )
  }

  return (
    <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-6">
      <h2 className="text-xl font-semibold text-text-primary dark:text-dark-text mb-4">
        File Manager ({files.length})
      </h2>

      <div className="space-y-3">
        <AnimatePresence>
          {files.map((file) => {
            const fileStatus = getFileStatus(file)
            
            return (
              <motion.div
                key={file.fileId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <StatusIcon status={fileStatus.status} />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-medium text-text-primary dark:text-dark-text truncate">
                          {file.originalFileName}
                        </p>
                        <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded">
                          {file.originalFormat}
                        </span>
                        {fileStatus.targetFormat && (
                          <>
                            <span className="text-gray-400">→</span>
                            <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded">
                              {fileStatus.targetFormat}
                            </span>
                          </>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-text-secondary dark:text-dark-text/70">
                        <span>{formatFileSize(file.size)}</span>
                        <span>
                          {fileStatus.status === 'uploaded' && 'Ready for conversion'}
                          {fileStatus.status === 'pending' && 'Queued for conversion'}
                          {fileStatus.status === 'in_progress' && `Converting... ${fileStatus.progress}%`}
                          {fileStatus.status === 'completed' && 'Conversion completed'}
                          {fileStatus.status === 'failed' && 'Conversion failed'}
                        </span>
                      </div>

                      {fileStatus.status === 'in_progress' && (
                        <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <motion.div
                            className="bg-accent h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${fileStatus.progress}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    {fileStatus.status === 'completed' && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleDownload(file)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    )}
                    
                    <button
                      onClick={() => onDeleteFile(file.fileId)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default FileManager