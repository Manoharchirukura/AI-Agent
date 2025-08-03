import React, { useState, useEffect, useRef } from 'react';

// Main App component
const App = () => {
  // State for managing the chat history
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Hello! I am an Agentic AI Health Symptom Checker. Please describe your symptoms, and I will provide you with information.',
    },
  ]);
  // State for the user's current input
  const [input, setInput] = useState('');
  // State for the loading indicator
  const [loading, setLoading] = useState(false);
  // Ref for auto-scrolling the chat area
  const chatEndRef = useRef(null);

  // useEffect to scroll to the bottom of the chat area when new messages are added
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Function to handle sending a message
  const handleSendMessage = async () => {
    if (input.trim() === '') return;

    const userMessage = { role: 'user', text: input };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setLoading(true);

    // This is a mock API response to bypass the 403 error.
    const mockApiResponse = {
      disclaimer: "This information is for educational purposes only and is not a substitute for professional medical advice. Always consult a healthcare provider for any health concerns.",
      conditions: [
        { name: "Common Cold", description: "A viral infection of your nose and throat (upper respiratory tract)."},
        { name: "Influenza (Flu)", description: "A viral infection that attacks your respiratory system—your nose, throat and lungs." },
        { name: "Sinusitis", description: "Inflammation or swelling of the tissue lining the sinuses."}
      ],
      urgency: "Low",
      remedies: [
        "Get plenty of rest to help your body fight the infection.",
        "Stay hydrated by drinking water, juice, and clear broths.",
        "Use a humidifier or take a steamy shower to relieve congestion.",
        "Gargle with salt water to soothe a sore throat."
      ],
      referralAdvice: "If symptoms worsen, last longer than 10 days, or if you experience a high fever (above 103°F or 39.4°C), difficulty breathing, or severe pain, you should consult a doctor."
    };

    // Simulate API loading time with a delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    setLoading(false);

    try {
      const aiMessage = {
        role: 'ai',
        content: mockApiResponse,
      };
      setMessages(prevMessages => [...prevMessages, aiMessage]);
    } catch (error) {
      console.error('Error processing mock response:', error);
      setMessages(prevMessages => [...prevMessages, { role: 'ai', text: 'Sorry, an error occurred while displaying the mock response.' }]);
    }
  };

  // Function to render the chat messages
  const renderMessage = (message, index) => {
    // Render user message
    if (message.role === 'user') {
      return (
        <div key={index} className="flex justify-end mb-4">
          <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs md:max-w-md">
            <p className="font-medium">You</p>
            <p>{message.text}</p>
          </div>
        </div>
      );
    }

    // Render AI message with structured content
    if (message.role === 'ai' && message.content) {
      const { disclaimer, conditions, urgency, remedies, referralAdvice } = message.content;
      return (
        <div key={index} className="flex justify-start mb-4">
          <div className="bg-gray-200 text-gray-800 p-4 rounded-lg max-w-sm md:max-w-xl shadow-md">
            <p className="font-bold text-lg mb-2">AI Symptom Checker</p>
            <div className="space-y-3">
              {/* Disclaimer */}
              <p className="text-sm italic text-gray-600 border-l-4 border-yellow-500 pl-2">
                <strong>Disclaimer:</strong> {disclaimer || "This is not a substitute for professional medical advice. Always consult with a qualified healthcare provider for any health concerns."}
              </p>
              {/* Conditions */}
              <div>
                <p className="font-semibold text-lg">Possible Conditions:</p>
                <ul className="list-disc list-inside ml-2 space-y-1">
                  {conditions.map((condition, i) => (
                    <li key={i}>
                      <span className="font-medium">{condition.name}:</span> {condition.description}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Urgency */}
              <div>
                <p className="font-semibold text-lg">Urgency Level:</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                  urgency === 'Emergency' ? 'bg-red-500 text-white' :
                  urgency === 'High' ? 'bg-orange-400 text-white' :
                  urgency === 'Medium' ? 'bg-yellow-400 text-gray-800' :
                  'bg-green-400 text-white'
                }`}>
                  {urgency}
                </span>
              </div>
              {/* Home Remedies */}
              <div>
                <p className="font-semibold text-lg">Home Remedies:</p>
                <ul className="list-disc list-inside ml-2 space-y-1">
                  {remedies.map((remedy, i) => (
                    <li key={i}>{remedy}</li>
                  ))}
                </ul>
              </div>
              {/* Referral Advice */}
              <div>
                <p className="font-semibold text-lg">Referral Advice:</p>
                <p>{referralAdvice}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Render initial AI greeting message or text-based error
    return (
      <div key={index} className="flex justify-start mb-4">
        <div className="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-sm md:max-w-xl">
          <p className="font-medium">AI Symptom Checker</p>
          <p>{message.text}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md p-4 sticky top-0 z-10 rounded-b-xl">
        <h1 className="text-2xl font-bold text-center text-blue-600">Agentic AI Health Symptom Checker</h1>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 sm:p-6 md:p-8">
        {messages.map(renderMessage)}
        {loading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-sm md:max-w-xl">
              <p className="font-medium">AI Symptom Checker</p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-75"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
      <div className="bg-white p-4 shadow-lg sticky bottom-0 z-10 rounded-t-xl">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !loading) {
                handleSendMessage();
              }
            }}
            className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe your symptoms..."
            disabled={loading}
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            disabled={loading}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
