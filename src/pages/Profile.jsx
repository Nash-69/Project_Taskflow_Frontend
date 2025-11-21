import { useState, useEffect } from 'react';
import { User, Mail, Lock, Save, Loader2, CheckCircle, Shield, Camera, X, Bell, BellOff, BellRing } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api'; 

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  // Notification states
  const [notificationStatus, setNotificationStatus] = useState('none');
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const isOAuthUser = user?.provider && user.provider !== 'local';

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        password: '',
        confirmPassword: '',
      });
      if (user.profile_picture) {
        setProfilePicturePreview(user.profile_picture);
      }
      checkNotificationStatus();
    }
  }, [user]);

  useEffect(() => {
  if (success) {
    const timer = setTimeout(() => {
      setSuccess(false);
    }, 2000); // Auto-hide after 3 seconds
    
    return () => clearTimeout(timer);
  }
}, [success]);

  useEffect(() => {
  if (error) {
    const timer = setTimeout(() => {
      setError(false);
    }, 2000); // Auto-hide after 3 seconds
    
    return () => clearTimeout(timer);
  }
}, [error]);


  const checkNotificationStatus = async () => {
    try {
      setCheckingStatus(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:5000/notifications/subscription/status', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      if (data.success) {
        setNotificationStatus(data.status);
      }
    } catch (error) {
      console.error('Failed to check notification status:', error);
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleSubscribeNotifications = async () => {
    try {
      setNotificationLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:5000/notifications/subscribe', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        setSuccess(true);
        setError('');
        await checkNotificationStatus();
      } else {
        setError(data.error || 'Failed to subscribe to notifications');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setError('Failed to subscribe to notifications. Please try again.');
    } finally {
      setNotificationLoading(false);
    }
  };

  const handleUnsubscribeNotifications = async () => {
    if (!window.confirm('Are you sure you want to unsubscribe from task notifications?')) {
      return;
    }

    try {
      setNotificationLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:5000/notifications/unsubscribe', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        setSuccess(true);
        setError('');
        await checkNotificationStatus();
      } else {
        setError(data.error || 'Failed to unsubscribe from notifications');
      }
    } catch (error) {
      console.error('Unsubscription error:', error);
      setError('Failed to unsubscribe. Please try again.');
    } finally {
      setNotificationLoading(false);
    }
  };

  const handleCancelPendingSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your pending subscription request?')) {
      return;
    }

    try {
      setNotificationLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:5000/notifications/unsubscribe', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        setSuccess(true);
        setError('');
        setNotificationStatus('none');
        await checkNotificationStatus();
      } else {
        setError(data.error || 'Failed to cancel subscription request');
      }
    } catch (error) {
      console.error('Cancel subscription error:', error);
      setError('Failed to cancel subscription. Please try again.');
    } finally {
      setNotificationLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess(false);
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }
      
      setProfilePicture(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicturePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setShowImageModal(false);
    }
  };

  const removeProfilePicture = () => {
    setProfilePicture(null);
    setProfilePicturePreview(null);
    setShowImageModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (isOAuthUser) {
      if (formData.name === user.name && !profilePicture) {
        setError('No changes detected');
        return;
      }
    } else {
      if (formData.password || formData.confirmPassword) {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return;
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          return;
        }
      }
    }

    setLoading(true);

    try {
      const updateData = {
        name: formData.name,
        profile_picture: profilePicturePreview
      };
      
      if (!isOAuthUser && formData.password) {
        updateData.password = formData.password;
      }

      const response = await authAPI.updateCurrentUser(updateData);
      
      if (response && response.user_id) {
        updateUser(response);
      }
      
      setSuccess(true);
      
      setFormData({
        ...formData,
        password: '',
        confirmPassword: '',
      });
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Profile update error:', err);
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/85 dark:bg-gray-800/85 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-300 dark:border-gray-700"
          style={{
            backdropFilter: 'blur(20px) saturate(180%)',
            boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)'
          }}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-3xl font-bold border-4 border-white/50 overflow-hidden">
                  {profilePicturePreview ? (
                    <img src={profilePicturePreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span>{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
                  )}
                </div>
                <button onClick={() => setShowImageModal(true)} className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-lg">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h1 className="text-3xl font-bold">{user?.name || 'User'}</h1>
                <p className="text-white/90 flex items-center mt-1">
                  <Mail className="w-4 h-4 mr-2" />
                  {user?.email}
                </p>
                {isOAuthUser && (
                  <span className="inline-flex items-center mt-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium">
                    <Shield className="w-4 h-4 mr-1" />
                    {user.provider?.toUpperCase()} Account
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Profile Settings</h2>

            {success && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border-2 border-green-500 rounded-xl flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                <span className="text-sm font-medium text-green-700 dark:text-green-400">
                  {notificationLoading ? 'Notification settings updated!' : 'Profile updated successfully!'}
                </span>
              </motion.div>
            )}

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border-2 border-red-500 rounded-xl">
                <span className="text-sm font-medium text-red-700 dark:text-red-400">{error}</span>
              </motion.div>
            )}

            {/* Notification Section */}
            <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl border-2 border-purple-200 dark:border-purple-800">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <Bell className="w-6 h-6 text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Task Notifications</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Get email reminders for upcoming and overdue tasks</p>
                  </div>
                </div>
              </div>

              {notificationStatus !== 'none' && (
                <div className={`mb-4 p-3 rounded-xl ${notificationStatus === 'confirmed' ? 'bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700' : 'bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700'}`}>
                  <p className={`text-sm font-semibold ${notificationStatus === 'confirmed' ? 'text-green-800 dark:text-green-200' : 'text-yellow-800 dark:text-yellow-200'}`}>
                    {notificationStatus === 'confirmed' ? '✓ You are subscribed to task notifications' : '⏳ Subscription pending - Please check your email to confirm'}
                  </p>
                </div>
              )}

              <div className="space-y-3">
                {notificationStatus !== 'confirmed' && (
                  <motion.button
                    whileHover={{ scale: (notificationLoading || checkingStatus) ? 1 : 1.02 }}
                    whileTap={{ scale: (notificationLoading || checkingStatus) ? 1 : 0.98 }}
                    onClick={handleSubscribeNotifications}
                    disabled={notificationLoading || checkingStatus || notificationStatus === 'pending'}
                    className={`w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                      notificationStatus === 'pending'
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-2 border-yellow-300 dark:border-yellow-700'
                        : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/50 border-2 border-purple-300 dark:border-purple-700'
                    }`}
                  >
                    {(notificationLoading || checkingStatus) ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Loading...</span>
                      </>
                    ) : notificationStatus === 'pending' ? (
                      <>
                        <BellRing className="w-5 h-5" />
                        <span>Subscription Pending - Check Email</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-5 h-5" />
                        <span>Subscribe to Notifications</span>
                      </>
                    )}
                  </motion.button>
                )}

                {notificationStatus === 'confirmed' && (
                  <motion.button
                    whileHover={{ scale: notificationLoading ? 1 : 1.02 }}
                    whileTap={{ scale: notificationLoading ? 1 : 0.98 }}
                    onClick={handleUnsubscribeNotifications}
                    disabled={notificationLoading}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 border-2 border-red-300 dark:border-red-700"
                  >
                    {notificationLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <BellOff className="w-5 h-5" />
                        <span>Unsubscribe from Notifications</span>
                      </>
                    )}
                  </motion.button>
                )}

                {notificationStatus === 'pending' && (
                  <motion.button
                    whileHover={{ scale: notificationLoading ? 1 : 1.02 }}
                    whileTap={{ scale: notificationLoading ? 1 : 0.98 }}
                    onClick={handleCancelPendingSubscription}
                    disabled={notificationLoading}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 border-2 border-gray-300 dark:border-gray-700"
                  >
                    {notificationLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Cancelling...</span>
                      </>
                    ) : (
                      <>
                        <X className="w-5 h-5" />
                        <span>Cancel Subscription Request</span>
                      </>
                    )}
                  </motion.button>
                )}
              </div>

              {notificationStatus === 'pending' && (
                <p className="mt-3 text-xs text-center text-gray-600 dark:text-gray-400">
                  Click the confirmation link in your email to activate notifications, or cancel the request above.
                </p>
              )}
            </div>

            {/* Rest of the form - Name, Email, Password, etc. */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required minLength={3} className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-gray-900 dark:text-white" placeholder="Enter your full name" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="email" value={user?.email || ''} disabled className="w-full pl-12 pr-4 py-4 bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-xl cursor-not-allowed text-gray-500 font-medium" />
                </div>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Email cannot be changed</p>
              </div>

              {!isOAuthUser && (
                <div className="pt-6 border-t-2 border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-bold mb-4 flex items-center text-gray-900 dark:text-white">
                    <Lock className="w-5 h-5 mr-2 text-purple-500" />
                    Change Password
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Leave blank if you don't want to change your password</p>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input type="password" name="password" value={formData.password} onChange={handleChange} minLength={6} className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium text-gray-900 dark:text-white" placeholder="Enter new password (min. 6 characters)" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300">Confirm New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} minLength={6} className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium text-gray-900 dark:text-white" placeholder="Confirm your new password" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {isOAuthUser && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl">
                  <div className="flex items-start">
                    <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">OAuth Account</p>
                      <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">You're signed in with {user.provider}. Password changes are not available for OAuth accounts.</p>
                    </div>
                  </div>
                </div>
              )}

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSubmit} disabled={loading} className="group relative w-full py-4 px-6 rounded-xl font-bold text-white overflow-hidden shadow-xl hover:shadow-2xl transition-all disabled:opacity-50">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
                <span className="relative flex items-center justify-center space-x-2">
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </>
                  )}
                </span>
              </motion.button>
            </div>
          </div>

          {/* Account Info */}
          <div className="border-t-2 border-gray-200 dark:border-gray-700 p-8 bg-gray-50 dark:bg-gray-900/50">
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Account Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Account Type</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {isOAuthUser ? `${user.provider?.toUpperCase()} OAuth` : 'Standard'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">User ID</span>
                <span className="font-mono text-xs text-gray-900 dark:text-white">{user?.user_id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Notifications</span>
                <span className={`font-bold ${notificationStatus === 'confirmed' ? 'text-green-600 dark:text-green-400' : notificationStatus === 'pending' ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-600 dark:text-gray-400'}`}>
                  {notificationStatus === 'confirmed' ? 'Enabled' : notificationStatus === 'pending' ? 'Pending' : 'Disabled'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Image Upload Modal */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowImageModal(false)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white/85 dark:bg-gray-800/85 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full border-2 border-gray-300 dark:border-gray-700" onClick={(e) => e.stopPropagation()} style={{ backdropFilter: 'blur(20px) saturate(180%)', boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)' }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Update Profile Picture</h3>
                <button onClick={() => setShowImageModal(false)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <label className="block">
                  <input type="file" accept="image/*" onChange={handleProfilePictureChange} className="hidden" id="profile-picture-input" />
                  <div className="cursor-pointer border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:border-blue-500 dark:hover:border-blue-500 transition-colors">
                    <Camera className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Click to upload a photo</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Max size: 5MB</p>
                  </div>
                </label>

                {profilePicturePreview && (
                  <button onClick={removeProfilePicture} className="w-full py-3 px-6 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl font-semibold hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors">
                    Remove Photo
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;