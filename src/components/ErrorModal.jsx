import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, AlertTriangle, Info, CheckCircle } from 'lucide-react';

const ErrorModal = ({ 
  isOpen, 
  onClose, 
  title = "Error", 
  message = "Something went wrong", 
  errors = [],
  type = "error" // error, warning, info, success
}) => {
  
  const getIcon = () => {
    switch(type) {
      case 'error':
        return <AlertCircle className="w-12 h-12 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-12 h-12 text-yellow-500" />;
      case 'info':
        return <Info className="w-12 h-12 text-blue-500" />;
      case 'success':
        return <CheckCircle className="w-12 h-12 text-green-500" />;
      default:
        return <AlertCircle className="w-12 h-12 text-red-500" />;
    }
  };

  const getColorScheme = () => {
    switch(type) {
      case 'error':
        return {
          bg: 'from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20',
          border: 'border-red-300 dark:border-red-700',
          text: 'text-red-900 dark:text-red-100',
          button: 'bg-red-600 hover:bg-red-700'
        };
      case 'warning':
        return {
          bg: 'from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20',
          border: 'border-yellow-300 dark:border-yellow-700',
          text: 'text-yellow-900 dark:text-yellow-100',
          button: 'bg-yellow-600 hover:bg-yellow-700'
        };
      case 'info':
        return {
          bg: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20',
          border: 'border-blue-300 dark:border-blue-700',
          text: 'text-blue-900 dark:text-blue-100',
          button: 'bg-blue-600 hover:bg-blue-700'
        };
      case 'success':
        return {
          bg: 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20',
          border: 'border-green-300 dark:border-green-700',
          text: 'text-green-900 dark:text-green-100',
          button: 'bg-green-600 hover:bg-green-700'
        };
      default:
        return {
          bg: 'from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20',
          border: 'border-red-300 dark:border-red-700',
          text: 'text-red-900 dark:text-red-100',
          button: 'bg-red-600 hover:bg-red-700'
        };
    }
  };

  const colors = getColorScheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border-2 border-gray-200 dark:border-gray-700"
          >
            {/* Header with Icon */}
            <div className={`bg-gradient-to-r ${colors.bg} p-6 border-b-2 ${colors.border}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  >
                    {getIcon()}
                  </motion.div>
                  <div>
                    <h3 className={`text-2xl font-bold ${colors.text}`}>
                      {title}
                    </h3>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className={`p-2 rounded-full hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors ${colors.text}`}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Main Message */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-700 dark:text-gray-300 text-base leading-relaxed"
              >
                {message}
              </motion.p>

              {/* Error Details */}
              {errors && errors.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-2"
                >
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Details:
                  </p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {errors.map((error, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + (index * 0.1) }}
                        className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
                      >
                        <p className="text-sm">
                          <span className="font-semibold text-gray-900 dark:text-white capitalize">
                            {error.field}:
                          </span>
                          <span className="text-gray-700 dark:text-gray-300 ml-2">
                            {error.message}
                          </span>
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className={`w-full py-3 px-6 ${colors.button} text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl`}
              >
                Got it
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Example usage component
const ExampleUsage = () => {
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

  const handleAPIError = (error) => {
    // Handle API error response
    if (error.response?.data) {
      const { message, errors } = error.response.data;
      showError(
        'Operation Failed',
        message || 'An error occurred',
        errors || [],
        'error'
      );
    } else {
      showError(
        'Network Error',
        'Unable to connect to the server. Please check your internet connection.',
        [],
        'error'
      );
    }
  };

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Error Modal Demo</h1>
      
      <div className="space-x-4">
        <button
          onClick={() => showError(
            'Validation Error',
            'Please fix the following errors:',
            [
              { field: 'due_date', message: 'Due date cannot be in the past. Please select today or a future date.' },
              { field: 'title', message: 'Title is too short (minimum 3 characters)' }
            ],
            'error'
          )}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Show Error
        </button>

        <button
          onClick={() => showError(
            'Warning',
            'This action cannot be undone',
            [],
            'warning'
          )}
          className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
        >
          Show Warning
        </button>

        <button
          onClick={() => showError(
            'Success',
            'Your task has been created successfully!',
            [],
            'success'
          )}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Show Success
        </button>

        <button
          onClick={() => showError(
            'Information',
            'Today\'s date is now allowed for task creation',
            [],
            'info'
          )}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Show Info
        </button>
      </div>

      <ErrorModal
        isOpen={errorModal.isOpen}
        onClose={() => setErrorModal({ ...errorModal, isOpen: false })}
        title={errorModal.title}
        message={errorModal.message}
        errors={errorModal.errors}
        type={errorModal.type}
      />
    </div>
  );
};

export default ErrorModal;
export { ExampleUsage };