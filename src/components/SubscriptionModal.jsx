import React from 'react'
import { motion } from 'framer-motion'
import { X, Check, Zap, Star, Crown } from 'lucide-react'
import Button from './Button'

const SubscriptionModal = ({ onClose }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      color: 'gray',
      features: [
        '5 conversions per day',
        'Basic file formats',
        'Standard quality',
        'Email support'
      ],
      limitations: [
        'No AI enhancements',
        'Limited file size (10MB)',
        'No cloud integration'
      ]
    },
    {
      name: 'Pro',
      price: '$15',
      period: 'per month',
      icon: Star,
      color: 'accent',
      popular: true,
      features: [
        'Unlimited conversions',
        'All file formats',
        'AI-powered enhancements',
        'OCR technology',
        'Cloud storage integration',
        'Priority support',
        'File size up to 100MB'
      ]
    },
    {
      name: 'Business',
      price: '$49',
      period: 'per month',
      icon: Crown,
      color: 'primary',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Automated workflows',
        'API access',
        'Custom integrations',
        'Advanced analytics',
        'File size up to 1GB',
        'Dedicated support'
      ]
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-surface dark:bg-dark-surface rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text-primary dark:text-dark-text">
                Choose Your Plan
              </h2>
              <p className="text-text-secondary dark:text-dark-text/70 mt-1">
                Unlock the full power of ConvertifyAI
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const IconComponent = plan.icon
              
              return (
                <motion.div
                  key={plan.name}
                  whileHover={{ scale: 1.02 }}
                  className={`relative border-2 rounded-xl p-6 ${
                    plan.popular 
                      ? 'border-accent shadow-lg shadow-accent/20' 
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-accent to-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-${plan.color === 'gray' ? 'gray-100 dark:bg-gray-800' : plan.color + '/10'} flex items-center justify-center`}>
                      <IconComponent className={`w-6 h-6 ${
                        plan.color === 'gray' 
                          ? 'text-gray-500' 
                          : plan.color === 'accent' 
                            ? 'text-accent' 
                            : 'text-primary'
                      }`} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-text-primary dark:text-dark-text mb-2">
                      {plan.name}
                    </h3>
                    
                    <div className="flex items-baseline justify-center mb-4">
                      <span className="text-3xl font-bold text-text-primary dark:text-dark-text">
                        {plan.price}
                      </span>
                      <span className="text-text-secondary dark:text-dark-text/70 ml-1">
                        /{plan.period}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-text-primary dark:text-dark-text">
                          {feature}
                        </span>
                      </div>
                    ))}
                    
                    {plan.limitations?.map((limitation, index) => (
                      <div key={index} className="flex items-center space-x-3 opacity-60">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-text-secondary dark:text-dark-text/70">
                          {limitation}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant={plan.popular ? 'accent' : plan.name === 'Free' ? 'secondary' : 'primary'}
                    className="w-full"
                    onClick={() => {
                      console.log(`Selected ${plan.name} plan`)
                      onClose()
                    }}
                  >
                    {plan.name === 'Free' ? 'Current Plan' : `Choose ${plan.name}`}
                  </Button>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-text-secondary dark:text-dark-text/70 mb-4">
              All plans include 30-day money-back guarantee
            </p>
            <div className="flex justify-center space-x-6 text-xs text-text-secondary dark:text-dark-text/70">
              <span>✓ No setup fees</span>
              <span>✓ Cancel anytime</span>
              <span>✓ 24/7 support</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SubscriptionModal