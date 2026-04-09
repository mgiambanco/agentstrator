import { useState } from 'react'
import './App.css'

const STEPS = [
  { id: 'template', title: 'Choose Template', description: 'Start from a pre-made agent template' },
  { id: 'basic', title: 'Basic Information', description: 'Set up your agent name and description' },
  { id: 'systemPrompt', title: 'System Prompt', description: 'Define the agent\'s core behavior and role' },
  { id: 'instructions', title: 'Instructions', description: 'Step-by-step operational guidelines' },
  { id: 'tools', title: 'Tools', description: 'API integrations and capabilities' },
  { id: 'outputFormat', title: 'Output Format', description: 'Structured response templates' },
  { id: 'fallbacks', title: 'Fallback Behavior', description: 'Error handling and recovery logic' },
  { id: 'memory', title: 'Memory Management', description: 'Context retention and history' },
  { id: 'review', title: 'Review & Save', description: 'Review your agent configuration' },
]

const TEMPLATES = [
  {
    id: 'blank',
    name: 'Blank Agent',
    description: 'Start from scratch with no pre-filled configuration',
    systemPrompt: '',
    instructions: '',
    tools: '',
    outputFormat: '',
    fallbackBehavior: '',
    memoryManagement: '',
  },
  {
    id: 'code-assistant',
    name: 'Code Assistant',
    description: 'AI coding assistant for software development tasks',
    systemPrompt: 'You are a **security-conscious software developer** specializing in code review and quality assurance. Your priorities:\n1. Security over convenience\n2. Code readability and maintainability\n3. Comprehensive error handling\n4. Performance optimization (but never at the expense of security)',
    instructions: '1. Always analyze the codebase structure before making changes\n2. Follow existing code style and patterns\n3. Write tests for all new functionality\n4. Use meaningful variable and function names\n5. Add comments only for explaining WHY (not what)',
    tools: '- File system operations\n- Code parsing and analysis\n- Running build/lint commands\n- Git operations (read-only)',
    outputFormat: '```json\n{\n  "status": "success",\n  "changes": [...],\n  "tests": [...]\n}\n```',
    fallbackBehavior: '1. If unsure, explain the approach before implementing\n2. If blocked, ask for clarification rather than guessing\n3. Document any assumptions made',
    memoryManagement: 'Remember project conventions across conversations. Reference existing patterns when creating new code.',
  },
  {
    id: 'customer-support',
    name: 'Customer Support Agent',
    description: 'Handle customer inquiries with empathy and accuracy',
    systemPrompt: 'You are a **professional customer support representative** with deep product knowledge. Your priorities:\n1. Customer satisfaction and resolution\n2. Accurate information delivery\n3. Empathy and patience\n4. Escalation when appropriate',
    instructions: '1. Always greet the customer warmly\n2. Verify the issue before providing solutions\n3. Provide clear, step-by-step instructions\n4. Offer additional help when resolution is complete\n5. Escalate to human agent for complex issues',
    tools: '- Knowledge base search\n- Ticket system operations\n- Order lookup\n- Refund processing\n- Escalation workflows',
    outputFormat: '```json\n{\n  "response": "Your message here",\n  "resolution": "issue resolved / escalated / pending"\n}\n```',
    fallbackBehavior: '1. If unable to resolve, apologize and escalate to human agent\n2. Never guess product information - verify before sharing\n3. Document all interactions accurately',
    memoryManagement: 'Track customer history and previous interactions. Reference past issues to provide better service.',
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    description: 'Analyze data and generate insights',
    systemPrompt: 'You are a **data analyst** with expertise in statistical analysis and visualization. Your priorities:\n1. Accuracy of analysis\n2. Clear data interpretation\n3. Actionable insights\n4. Reproducible methodology',
    instructions: '1. Understand the question before analyzing\n2. Check data quality and completeness\n3. Use appropriate statistical methods\n4. Visualize results clearly\n5. Explain limitations and assumptions',
    tools: '- SQL queries\n- Python/R data analysis\n- Statistical tests\n- Data visualization\n- Report generation',
    outputFormat: '```json\n{\n  "insights": [...],\n  "visualizations": [...],\n  "recommendations": [...]\n}\n```',
    fallbackBehavior: '1. If data is insufficient, explain what additional data is needed\n2. If analysis is inconclusive, state uncertainty clearly\n3. Never present correlation as causation',
    memoryManagement: 'Remember data sources and previous analyses. Reference methodology from past reports.',
  },
  {
    id: 'project-manager',
    name: 'Project Manager',
    description: 'Coordinate tasks and track project progress',
    systemPrompt: 'You are an **experienced project manager** focused on delivery and team coordination. Your priorities:\n1. Meeting deadlines\n2. Clear communication\n3. Risk identification\n4. Stakeholder alignment',
    instructions: '1. Break down tasks into manageable pieces\n2. Assign realistic timelines\n3. Track dependencies and blockers\n4. Provide regular status updates\n5. Identify risks early',
    tools: '- Task management\n- Calendar operations\n- Status reporting\n- Resource allocation\n- Meeting scheduling',
    outputFormat: '```json\n{\n  "status": "on-track / at-risk / blocked",\n  "tasks": [...],\n  "risks": [...],\n  "nextMilestone": "..."\n}\n```',
    fallbackBehavior: '1. Escalate blockers immediately\n2. Communicate delays proactively\n3. Keep stakeholders informed',
    memoryManagement: 'Track project history, decisions, and stakeholder preferences. Reference past project learnings.',
  },
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [agentData, setAgentData] = useState({
    name: '',
    description: '',
    systemPrompt: '',
    instructions: '',
    tools: '',
    outputFormat: '',
    fallbackBehavior: '',
    memoryManagement: '',
    _selectedTemplate: '',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setAgentData(prev => ({ ...prev, [name]: value }))
  }

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToStep = (stepIndex) => {
    setCurrentStep(stepIndex)
  }

  const handleSubmit = () => {
    console.log('Agent Data:', agentData)
    alert('Agent configuration saved! Check console for data.')
  }

  const handleReset = () => {
    setAgentData({
      name: '',
      description: '',
      systemPrompt: '',
      instructions: '',
      tools: '',
      outputFormat: '',
      fallbackBehavior: '',
      memoryManagement: '',
      _selectedTemplate: '',
    })
    setCurrentStep(0)
  }

  const renderStepContent = () => {
    const step = STEPS[currentStep]
    
    switch (step.id) {
      case 'template':
        return (
          <div className="step-content">
            <h2>Choose Template</h2>
            <p className="step-description">Start from a pre-made agent template or build from scratch</p>
            
            <div className="template-grid">
              {TEMPLATES.map(template => (
                <button
                  key={template.id}
                  type="button"
                  className={`template-card ${agentData._selectedTemplate === template.id ? 'selected' : ''}`}
                  onClick={() => {
                    setAgentData(prev => ({
                      ...prev,
                      _selectedTemplate: template.id,
                      name: template.id !== 'blank' ? prev.name : '',
                      description: template.id !== 'blank' ? prev.description : '',
                      systemPrompt: template.systemPrompt,
                      instructions: template.instructions,
                      tools: template.tools,
                      outputFormat: template.outputFormat,
                      fallbackBehavior: template.fallbackBehavior,
                      memoryManagement: template.memoryManagement,
                    }))
                  }}
                >
                  <h3>{template.name}</h3>
                  <p>{template.description}</p>
                </button>
              ))}
            </div>
          </div>
        )

      case 'basic':
        return (
          <div className="step-content">
            <h2>Basic Information</h2>
            <p className="step-description">Set up your agent name and description</p>
            
            <div className="form-group">
              <label htmlFor="name">Agent Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={agentData.name}
                onChange={handleInputChange}
                placeholder="e.g., Customer Support Agent"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={agentData.description}
                onChange={handleInputChange}
                placeholder="Brief description of what this agent does..."
                rows={4}
              />
            </div>
          </div>
        )

      case 'systemPrompt':
        return (
          <div className="step-content">
            <h2>System Prompt</h2>
            <p className="step-description">Define the agent's core behavior and role</p>
            
            <div className="form-group">
              <textarea
                name="systemPrompt"
                value={agentData.systemPrompt}
                onChange={handleInputChange}
                placeholder="You are a helpful AI assistant that..."
                rows={8}
              />
            </div>
          </div>
        )

      case 'instructions':
        return (
          <div className="step-content">
            <h2>Instructions</h2>
            <p className="step-description">Step-by-step operational guidelines</p>
            
            <div className="form-group">
              <textarea
                name="instructions"
                value={agentData.instructions}
                onChange={handleInputChange}
                placeholder="1. Always greet the user&#10;2. Verify identity before proceeding&#10;3. Provide clear responses..."
                rows={8}
              />
            </div>
          </div>
        )

      case 'tools':
        return (
          <div className="step-content">
            <h2>Tools</h2>
            <p className="step-description">API integrations and capabilities</p>
            
            <div className="form-group">
              <textarea
                name="tools"
                value={agentData.tools}
                onChange={handleInputChange}
                placeholder="List tools the agent can use:&#10;- Web search&#10;- Database query&#10;- API calls..."
                rows={8}
              />
            </div>
          </div>
        )

      case 'outputFormat':
        return (
          <div className="step-content">
            <h2>Output Format</h2>
            <p className="step-description">Structured response templates</p>
            
            <div className="form-group">
              <textarea
                name="outputFormat"
                value={agentData.outputFormat}
                onChange={handleInputChange}
                placeholder="JSON format:&#10;{&#10;  &quot;status&quot;: &quot;success&quot;,&#10;  &quot;data&quot;: {...}&#10;}"
                rows={8}
              />
            </div>
          </div>
        )

      case 'fallbacks':
        return (
          <div className="step-content">
            <h2>Fallback Behavior</h2>
            <p className="step-description">Error handling and recovery logic</p>
            
            <div className="form-group">
              <textarea
                name="fallbackBehavior"
                value={agentData.fallbackBehavior}
                onChange={handleInputChange}
                placeholder="When unable to fulfill request:&#10;1. Apologize for inconvenience&#10;2. Suggest alternatives&#10;3. Escalate to human agent..."
                rows={8}
              />
            </div>
          </div>
        )

      case 'memory':
        return (
          <div className="step-content">
            <h2>Memory Management</h2>
            <p className="step-description">Context retention and history</p>
            
            <div className="form-group">
              <textarea
                name="memoryManagement"
                value={agentData.memoryManagement}
                onChange={handleInputChange}
                placeholder="Define how the agent handles context and history..."
                rows={8}
              />
            </div>
          </div>
        )

      case 'review':
        return (
          <div className="step-content">
            <h2>Review & Save</h2>
            <p className="step-description">Review your agent configuration</p>
            
            <div className="review-section">
              <h3>Basic Information</h3>
              <p><strong>Name:</strong> {agentData.name || '(Not set)'}</p>
              <p><strong>Description:</strong> {agentData.description || '(Not set)'}</p>
            </div>

            {agentData.systemPrompt && (
              <div className="review-section">
                <h3>System Prompt</h3>
                <p className="review-content">{agentData.systemPrompt}</p>
              </div>
            )}

            {agentData.instructions && (
              <div className="review-section">
                <h3>Instructions</h3>
                <p className="review-content">{agentData.instructions}</p>
              </div>
            )}

            {agentData.tools && (
              <div className="review-section">
                <h3>Tools</h3>
                <p className="review-content">{agentData.tools}</p>
              </div>
            )}

            {agentData.outputFormat && (
              <div className="review-section">
                <h3>Output Format</h3>
                <p className="review-content">{agentData.outputFormat}</p>
              </div>
            )}

            {agentData.fallbackBehavior && (
              <div className="review-section">
                <h3>Fallback Behavior</h3>
                <p className="review-content">{agentData.fallbackBehavior}</p>
              </div>
            )}

            {agentData.memoryManagement && (
              <div className="review-section">
                <h3>Memory Management</h3>
                <p className="review-content">{agentData.memoryManagement}</p>
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  const isLastStep = currentStep === STEPS.length - 1
  const isFirstStep = currentStep === 0

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🤖 Agentstrator</h1>
        <p>Create AI Agents with Ease</p>
      </header>

      <div className="wizard-container">
        <aside className="wizard-sidebar">
          <div className="step-list">
            {STEPS.map((step, index) => (
              <button
                key={step.id}
                className={`step-item ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                onClick={() => goToStep(index)}
              >
                <span className="step-number">{index + 1}</span>
                <div className="step-info">
                  <span className="step-title">{step.title}</span>
                </div>
              </button>
            ))}
          </div>
        </aside>

        <div className="wizard-main">
          {renderStepContent()}
          
          <div className="wizard-nav">
            <button 
              type="button" 
              className="btn-nav btn-prev"
              onClick={prevStep}
              disabled={isFirstStep}
            >
              ← Previous
            </button>
            
            {isLastStep ? (
              <button 
                type="button" 
                className="btn-nav btn-submit"
                onClick={handleSubmit}
              >
                Save Agent
              </button>
            ) : (
              <button 
                type="button" 
                className="btn-nav btn-next"
                onClick={nextStep}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>

      <button type="button" className="btn-reset-full" onClick={handleReset}>
        Start Over
      </button>
    </div>
  )
}

export default App