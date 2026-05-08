import React from 'react';

export default function ErrorState({ message, onRetry }) {
  if (!message) return null;

  const messages = Array.isArray(message) ? message : [message];

  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md my-4" role="alert">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-red-800">There was an error</h3>
          <div className="mt-2 text-sm text-red-700">
            {messages.map((msg, index) => (
              <p key={index}>{msg}</p>
            ))}
          </div>
          {onRetry && (
            <div className="mt-4">
              <button
                type="button"
                onClick={onRetry}
                className="bg-red-100 hover:bg-red-200 text-red-800 font-semibold py-1 px-4 border border-red-200 rounded focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
