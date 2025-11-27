import { useState } from 'react'

interface CreateAgentModalProps {
  isOpen: boolean
  onClose: () => void
  onCreateAgent: (agentData: NewAgentData) => void
}

export interface NewAgentData {
  name: string
  category: string
  description: string
  systemPrompt: string
  systemPromptFile?: File
  knowledgeBase: string
  knowledgeBaseFiles: File[]
}

export default function CreateAgentModal({ isOpen, onClose, onCreateAgent }: CreateAgentModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<NewAgentData>({
    name: '',
    category: 'Business',
    description: '',
    systemPrompt: '',
    systemPromptFile: undefined,
    knowledgeBase: '',
    knowledgeBaseFiles: [],
  })

  const categories = ['Business', 'Finance', 'Marketing', 'Support', 'Operations', 'HR', 'Education', 'Healthcare', 'Technology', 'Other']

  const handleInputChange = (field: keyof NewAgentData, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSystemPromptFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setFormData({ ...formData, systemPromptFile: file })

      // Read file content and populate text area
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData(prev => ({
            ...prev,
            systemPrompt: event.target!.result as string,
            systemPromptFile: file
          }))
        }
      }
      reader.readAsText(file)
    }
  }

  const handleKnowledgeBaseFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      setFormData({ ...formData, knowledgeBaseFiles: [...formData.knowledgeBaseFiles, ...filesArray] })
    }
  }

  const removeKnowledgeBaseFile = (index: number) => {
    const newFiles = formData.knowledgeBaseFiles.filter((_, i) => i !== index)
    setFormData({ ...formData, knowledgeBaseFiles: newFiles })
  }

  const removeSystemPromptFile = () => {
    setFormData({ ...formData, systemPromptFile: undefined })
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    onCreateAgent(formData)
    handleClose()
  }

  const handleClose = () => {
    setCurrentStep(1)
    setFormData({
      name: '',
      category: 'Business',
      description: '',
      systemPrompt: '',
      systemPromptFile: undefined,
      knowledgeBase: '',
      knowledgeBaseFiles: [],
    })
    onClose()
  }

  const isStep1Valid = formData.name.trim() !== '' && formData.description.trim() !== ''
  const isStep2Valid = formData.systemPrompt.trim() !== ''

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Create New Agent</h2>
            <button
              onClick={handleClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep >= step
                        ? 'bg-white text-purple-600'
                        : 'bg-purple-400 text-white'
                    }`}
                  >
                    {step}
                  </div>
                  <span className={`text-xs mt-2 ${currentStep >= step ? 'text-white font-semibold' : 'text-purple-200'}`}>
                    {step === 1 && 'Basic Info'}
                    {step === 2 && 'System Prompt'}
                    {step === 3 && 'Knowledge Base'}
                  </span>
                </div>
                {step < 3 && (
                  <div className={`h-1 flex-1 mx-2 rounded ${currentStep > step ? 'bg-white' : 'bg-purple-400'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-8">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Agent Basic Information</h3>
                <p className="text-gray-600 text-sm mb-6">Provide the essential details about your AI agent</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Agent Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Customer Support Assistant"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe what your agent does and its key features..."
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">{formData.description.length} characters</p>
              </div>
            </div>
          )}

          {/* Step 2: System Prompt */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">System Prompt Configuration</h3>
                <p className="text-gray-600 text-sm mb-6">Define the behavior and personality of your AI agent</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  System Prompt <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.systemPrompt}
                  onChange={(e) => handleInputChange('systemPrompt', e.target.value)}
                  placeholder="You are a helpful AI assistant that specializes in... Your tone should be... You should always..."
                  rows={8}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">{formData.systemPrompt.length} characters</p>
              </div>

              <div className="border-t-2 border-gray-200 pt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Or Upload System Prompt File
                </label>
                <p className="text-xs text-gray-500 mb-3">Upload a .txt or .md file containing your system prompt</p>

                {formData.systemPromptFile ? (
                  <div className="flex items-center justify-between p-4 bg-purple-50 border-2 border-purple-300 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <div>
                        <p className="font-semibold text-gray-800">{formData.systemPromptFile.name}</p>
                        <p className="text-xs text-gray-500">{(formData.systemPromptFile.size / 1024).toFixed(2)} KB</p>
                      </div>
                    </div>
                    <button
                      onClick={removeSystemPromptFile}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <input
                      type="file"
                      accept=".txt,.md"
                      onChange={handleSystemPromptFileUpload}
                      className="hidden"
                      id="system-prompt-upload"
                    />
                    <label
                      htmlFor="system-prompt-upload"
                      className="flex flex-col items-center justify-center w-full p-8 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all"
                    >
                      <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-sm font-semibold text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500 mt-1">TXT or MD files only</p>
                    </label>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Knowledge Base */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Knowledge Base Setup</h3>
                <p className="text-gray-600 text-sm mb-6">Add domain-specific knowledge and documentation for your agent</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Knowledge Base Text
                </label>
                <textarea
                  value={formData.knowledgeBase}
                  onChange={(e) => handleInputChange('knowledgeBase', e.target.value)}
                  placeholder="Add any specific knowledge, guidelines, FAQs, or documentation that your agent should reference..."
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">{formData.knowledgeBase.length} characters</p>
              </div>

              <div className="border-t-2 border-gray-200 pt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Upload Knowledge Base Files
                </label>
                <p className="text-xs text-gray-500 mb-3">Upload documents, PDFs, or text files containing relevant information</p>

                {formData.knowledgeBaseFiles.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {formData.knowledgeBaseFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-blue-50 border-2 border-blue-300 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{file.name}</p>
                            <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeKnowledgeBaseFile(index)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="relative">
                  <input
                    type="file"
                    multiple
                    accept=".txt,.md,.pdf,.doc,.docx"
                    onChange={handleKnowledgeBaseFileUpload}
                    className="hidden"
                    id="knowledge-base-upload"
                  />
                  <label
                    htmlFor="knowledge-base-upload"
                    className="flex flex-col items-center justify-center w-full p-8 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all"
                  >
                    <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-sm font-semibold text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500 mt-1">TXT, MD, PDF, DOC, DOCX files (multiple files supported)</p>
                  </label>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-blue-800 mb-1">Optional but Recommended</p>
                    <p className="text-xs text-blue-700">Adding knowledge base content helps your agent provide more accurate and context-aware responses. You can always add or update this later.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 p-6 rounded-b-2xl flex items-center justify-between border-t-2 border-gray-200">
          <div className="text-sm text-gray-600">
            Step {currentStep} of 3
          </div>
          <div className="flex space-x-3">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={handleClose}
              className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            {currentStep < 3 ? (
              <button
                onClick={handleNext}
                disabled={currentStep === 1 ? !isStep1Valid : currentStep === 2 ? !isStep2Valid : false}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Create Agent
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
