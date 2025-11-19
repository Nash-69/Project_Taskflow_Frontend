import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Rocket, Target, Users, Zap, Shield, TrendingUp, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: 'Stay Organized',
      description: 'Keep all your tasks in one place. Set priorities, due dates, and track progress effortlessly.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Rocket className="w-12 h-12" />,
      title: 'Boost Productivity',
      description: 'Focus on what matters most. Our intuitive interface helps you work smarter, not harder.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: 'Achieve Goals',
      description: 'Turn dreams into reality. Break down big goals into manageable tasks and celebrate wins.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Lightning Fast',
      description: 'Experience blazing-fast performance. Add, edit, and complete tasks in seconds.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Secure & Private',
      description: 'Your data is encrypted and secure. We respect your privacy and never share your information.',
      color: 'from-red-500 to-rose-500',
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Track Progress',
      description: 'Visualize your productivity with stats and insights. See how much you accomplish.',
      color: 'from-indigo-500 to-blue-500',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Active Users' },
    { number: '1M+', label: 'Tasks Completed' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      content: 'TaskFlow has revolutionized how I manage my projects. The interface is beautiful and intuitive!',
      avatar: '👩‍💼',
    },
    {
      name: 'Mike Chen',
      role: 'Software Engineer',
      content: 'Best task manager I\'ve ever used. The dark mode is perfect for late-night coding sessions.',
      avatar: '👨‍💻',
    },
    {
      name: 'Emma Davis',
      role: 'Freelance Designer',
      content: 'Clean, simple, and powerful. TaskFlow helps me stay on top of all my client projects.',
      avatar: '👩‍🎨',
    },
  ];

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Organize Your Life
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">with TaskFlow</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
              The most beautiful and intuitive task manager. Stay focused, organized, and productive every single day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link
                  to="/dashboard"
                  className="px-8 py-4 gradient-primary text-white text-lg font-semibold rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="px-8 py-4 gradient-primary text-white text-lg font-semibold rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/login"
                    className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-lg font-semibold rounded-xl border-2 border-gray-300 dark:border-gray-700 hover:shadow-xl transition-all"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </motion.div>

          {/* Floating Cards Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-16 relative"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-6 card-hover"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                      i === 1 ? 'from-red-500 to-orange-500' :
                      i === 2 ? 'from-yellow-500 to-green-500' :
                      'from-blue-500 to-purple-500'
                    }`}></div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {i === 1 ? 'High Priority' : i === 2 ? 'Medium Priority' : 'Low Priority'}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2">Sample Task {i}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    This is how your tasks will look in TaskFlow. Clean and organized.
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full filter blur-3xl"></div>
        </div>
        <div className="absolute bottom-0 left-0 -z-10 opacity-20">
          <div className="w-96 h-96 bg-gradient-to-tr from-pink-500 to-yellow-500 rounded-full filter blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Everything you need to stay productive
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 card-hover"
              >
                <div className={`inline-block p-3 bg-gradient-to-r ${feature.color} rounded-xl text-white mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Trusted by Thousands</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What People Say</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Join thousands of happy users
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 card-hover"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="text-4xl mr-3">{testimonial.avatar}</div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Things Done?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Join thousands of users who are crushing their goals with TaskFlow
            </p>
            {!user && (
              <Link
                to="/signup"
                className="inline-block px-10 py-4 gradient-primary text-white text-lg font-semibold rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all"
              >
                Start Your Free Journey
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;