'use client'

import { useAccount } from 'wagmi'
import { useState } from 'react'

export default function DentalChatbot() {
  const { address, isConnected } = useAccount()
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState('')
  const [storageHash, setStorageHash] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!question.trim()) {
      setError('Please enter a dental health question')
      return
    }

    if (!isConnected) {
      setError('Please connect your wallet first')
      return
    }

    setIsLoading(true)
    setError('')
    setResponse('')
    setStorageHash('')

    try {
      // Send request to our AI API route
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          question, 
          wallet: address 
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to get AI response')
      }

      const data = await res.json()
      
      setResponse(data.response)
      setStorageHash(data.storageHash)
    } catch (err: any) {
      console.error('Error:', err)
      setError(err.message || 'An error occurred while processing your request')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">AI Dental Health Assistant</h1>
          <p className="text-gray-600">Get professional dental health advice powered by AI</p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          {isConnected ? (
            <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <span className="font-medium text-green-800">Connected Wallet:</span>{' '}
              <span className="text-gray-700 font-mono">{address}</span>
            </div>
          ) : (
            <div className="mb-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <span className="text-yellow-800">Please connect your wallet to use the AI dental assistant</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-1">
                Ask a dental health question
              </label>
              <textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Example: What are the early signs of gum disease? How often should I floss? What causes tooth sensitivity?"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                disabled={isLoading || !isConnected}
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading || !isConnected}
              className={`w-full py-3 px-4 rounded-lg text-white font-medium transition ${
                isLoading || !isConnected 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                'Ask AI Assistant'
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
              {error}
            </div>
          )}
        </div>

        {response && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">AI Response</h2>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-gray-700 whitespace-pre-wrap">{response}</p>
            </div>
          </div>
        )}

        {storageHash && (
          <div className="bg-white rounded-xl shadow-lg p-6 animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Storage Confirmation</h2>
            <div className="flex items-start space-x-2">
              <div className="flex-shrink-0 mt-1">
                <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-green-700 font-medium">Saved on 0G Storage</p>
                <p className="text-sm text-gray-600 mt-1 break-all font-mono">Hash: {storageHash}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
