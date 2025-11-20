import { Component, createContext, useContext, useState } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

// ==================== ERROR CONTEXT ====================
const ErrorContext = createContext();

export const ErrorProvider = ({ children }) => {
  const [errorModal, setErrorModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    errors: [],
    type: 'error'
  });

  const showError = (title, message, errors = [], type = 'error') => {
    setErrorModal({
      isOpen: true,
      title,
      message,
      errors,
      type
    });
  };

  const hideError = () => {
    setErrorModal({
      ...errorModal,
      isOpen: false
    });
  };

  const handleAPIError = (error) => {
    console.error('API Error:', error);
    
    if (error.response?.data) {
      const { message, errors, error: errorMsg } = error.response.data;
      showError(
        'Operation Failed',
        message || errorMsg || 'An error occurred',
        errors || [],
        'error'
      );
    } else if (error.request) {
      showError(
        'Network Error',
        'Unable to connect to the server. Please check your internet connection.',
        [],
        'error'
      );
    } else {
      showError(
        'Error',
        error.message || 'An unexpected error occurred',
        [],
        'error'
      );
    }
  };

  return (
    <ErrorContext.Provider value={{ errorModal, showError, hideError, handleAPIError }}>
      {children}
    </ErrorContext.Provider>
  );
};

// Custom hook to use error context
export const useError = () => {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error('useError must be used within ErrorProvider');
  }
  return context;
};

// ==================== ERROR BOUNDARY CLASS ====================
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error Boundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });

    // Log to error reporting service (e.g., Sentry)
    // logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
    // Optionally reload the page or navigate to home
    // window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-900 dark:to-red-900/20 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 border-2 border-red-200 dark:border-red-800"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="flex justify-center mb-6"
            >
              <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-12 h-12 text-red-600 dark:text-red-400" />
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4"
            >
              Oops! Something went wrong
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center text-gray-600 dark:text-gray-400 mb-6"
            >
              We encountered an unexpected error. Don't worry, your data is safe. Please try refreshing the page or contact support if the problem persists.
            </motion.p>

            {/* Error Details (Development only) */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800 max-h-48 overflow-y-auto"
              >
                <p className="text-sm font-semibold text-red-900 dark:text-red-100 mb-2">
                  Error Details (Development Mode):
                </p>
                <pre className="text-xs text-red-800 dark:text-red-200 overflow-x-auto">
                  {this.state.error.toString()}
                  {this.state.errorInfo && this.state.errorInfo.componentStack}
                </pre>
              </motion.div>
            )}

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={this.handleReset}
                className="flex-1 flex items-center justify-center space-x-2 py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Try Again</span>
              </button>

              <button
                onClick={() => window.location.href = '/'}
                className="flex-1 py-3 px-6 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-700 transition-all"
              >
                Go to Home
              </button>
            </motion.div>

            {/* Support Link */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6"
            >
              Need help?{' '}
              <a href="mailto:support@taskflow.com" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold">
                Contact Support
              </a>
            </motion.p>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

// ==================== USAGE EXAMPLES ====================

// Example 1: Using the hook in a component
const ExampleComponent = () => {
  const { showError, handleAPIError } = useError();

  const createTask = async () => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: 'Test' })
      });
      
      if (!response.ok) {
        const error = await response.json();
        handleAPIError({ response: { data: error } });
      }
    } catch (error) {
      handleAPIError(error);
    }
  };

  const showCustomError = () => {
    showError(
      'Validation Error',
      'Please fix the following errors:',
      [
        { field: 'due_date', message: 'Due date cannot be in the past' },
        { field: 'title', message: 'Title is required' }
      ],
      'error'
    );
  };

  return (
    <div>
      <button onClick={createTask}>Create Task</button>
      <button onClick={showCustomError}>Show Error</button>
    </div>
  );
};

// Example 2: Wrapping your app
const App = () => {
  return (
    <ErrorBoundary>
      <ErrorProvider>
        {/* Your app components */}
        <ExampleComponent />
      </ErrorProvider>
    </ErrorBoundary>
  );
};

export default ErrorBoundary;
export { ExampleComponent, App };