import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, BarChart3, Bell, Shield, Brain, Calendar, TrendingUp, Users, CheckCircle, Clock, Star, Menu, X, ChevronDown, Send, Play, Pause, Mic2Icon } from 'lucide-react';
import { chatAPI } from './apis/api';

// Mock ChatBox Component
const ChatBox = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI health assistant. How can I help you today?", sender: "bot" }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async() => {
    if (inputText.trim()) {
      const newMessage = { id: Date.now(), text: inputText, sender: "user" };
      setMessages(prev => [...prev, newMessage]);
      setInputText("");
      
      setIsTyping(true)
      const botResponse = await chatAPI(inputText.trim());
      const botMessage = {
        id: Date.now() +1,
        text: botResponse.candidates[0].content.parts[0].text,
        sender: "bot"
      }
      console.log(botResponse, botMessage)
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false)

    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md h-96 flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="font-bold text-lg">Health Assistant</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-xl ${
                msg.sender === 'user' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 p-3 rounded-xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your health question..."
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div className='flex justify-center items-center gap-3'>
            <button 
              onClick={sendMessage}
              className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
         
            <button 
              onClick={sendMessage}
              className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors"
            >
              <Mic2Icon className="w-5 h-5" />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

// Analytics Modal Component
const AnalyticsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const healthData = [
    { month: 'Jan', consultations: 65, satisfaction: 4.8 },
    { month: 'Feb', consultations: 78, satisfaction: 4.9 },
    { month: 'Mar', consultations: 82, satisfaction: 4.7 },
    { month: 'Apr', consultations: 95, satisfaction: 4.9 },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="font-bold text-2xl">Health Analytics Dashboard</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-green-600">1,247</div>
              <div className="text-gray-600">Total Consultations</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">4.8★</div>
              <div className="text-gray-600">Avg Rating</div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl">
            <h4 className="font-bold mb-3">Monthly Consultation Trends</h4>
            <div className="space-y-2">
              {healthData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="font-medium">{data.month}</span>
                  <div className="flex items-center space-x-4">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${(data.consultations / 100) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-8">{data.consultations}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl">
            <h4 className="font-bold text-lg mb-2">Health Score</h4>
            <div className="text-3xl font-bold">87/100</div>
            <p className="opacity-90">Your overall health metrics are looking great!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {  
  const [backendMessage, setBackendMessage] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [statsVisible, setStatsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    { name: "Priya Sharma", location: "Rural Bihar", text: "SehatSathi helped me get medical guidance when no doctor was available in my village." },
    { name: "Rajesh Kumar", location: "Remote Rajasthan", text: "The AI assistant provided accurate health advice that saved me a trip to the city." },
    { name: "Sunita Devi", location: "Village Haryana", text: "Now I can track my family's health easily and get reminders for medications." }
  ];

  // Scroll handler for navbar background
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for sections
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          if (entry.target.id === 'home') {
            setStatsVisible(true);
          }
        }
      });
    }, { threshold: 0.6 });

    sections.forEach(section => observer.observe(section));
    return () => sections.forEach(section => observer.unobserve(section));
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Mock backend call
  useEffect(() => {
    setTimeout(() => {
      setBackendMessage("Connected successfully! 🚀");
    }, 1500);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-white">
      {/* Header/Navbar */}
      <header className={`fixed w-full top-0 z-40 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-md'
      } border-b border-green-100`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="bg-green-500 p-2 rounded-full transform hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-green-600 hover:text-green-700 transition-colors">Sehat Sathi</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'features', label: 'Features' },
                { id: 'testimonials', label: 'Testimonials' },
                { id: 'about', label: 'About' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-medium transition-all duration-200 hover:text-green-600 ${
                    activeSection === item.id ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => setIsChatOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105"
              >
                Chat Now
              </button>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-green-100 animate-in slide-in-from-top-5">
            <div className="px-4 py-6 space-y-4">
              {[
                { id: 'home', label: 'Home' },
                { id: 'features', label: 'Features' },
                { id: 'testimonials', label: 'Testimonials' },
                { id: 'about', label: 'About' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left font-medium py-2 transition-colors ${
                    activeSection === item.id ? 'text-green-600' : 'text-gray-700 hover:text-green-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsChatOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-full font-medium transition-colors"
              >
                Start Chat
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-green-600">Sehat Sathi</span> – AI & Blockchain
              <br />
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Powered Health Assistant
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed opacity-90">
              Bringing healthcare access to every village through intelligent AI assistance, 
              secure blockchain records, and smart health management systems.
            </p>

            {/* Backend Response with animation */}
            <div className="mb-8">
              <p className={`text-lg font-semibold transition-all duration-500 ${
                backendMessage.includes('🚀') 
                  ? 'text-green-700 scale-105' 
                  : 'text-yellow-600'
              }`}>
                {backendMessage || "Connecting to backend..."}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button 
                onClick={() => setIsChatOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2 group"
              >
                <MessageCircle className="w-5 h-5 group-hover:animate-bounce" />
                <span>Chat with Bot</span>
              </button>
              <button 
                onClick={() => setIsAnalyticsOpen(true)}
                className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <BarChart3 className="w-5 h-5 group-hover:animate-pulse" />
                <span>View Analytics</span>
              </button>
            </div>

            {/* Animated Statistics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { icon: Users, value: "25K+", label: "Active Users", color: "green", delay: "0ms" },
                { icon: CheckCircle, value: "98.5%", label: "Queries Resolved", color: "blue", delay: "200ms" },
                { icon: Star, value: "4.9/5", label: "Satisfaction Rate", color: "green", delay: "400ms" },
                { icon: Clock, value: "<5s", label: "Response Time", color: "blue", delay: "600ms" }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className={`bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 transition-all duration-500 hover:shadow-2xl hover:scale-105 cursor-pointer ${
                    stat.color === 'green' ? 'border-green-100 hover:border-green-300' : 'border-blue-100 hover:border-blue-300'
                  } ${statsVisible ? 'animate-in fade-in slide-in-from-bottom-5' : 'opacity-0'}`}
                  style={{ animationDelay: stat.delay }}
                >
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className={`w-8 h-8 ${stat.color === 'green' ? 'text-green-600' : 'text-blue-600'}`} />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1 counter">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-5">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Transforming Rural Healthcare with Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform combines cutting-edge AI and blockchain technology 
              to deliver healthcare solutions directly to rural communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "AI-Powered Personal Health Assistant",
                description: "Get instant medical guidance through our intelligent AI system trained on vast medical knowledge to provide accurate health recommendations.",
                color: "green"
              },
              {
                icon: Shield,
                title: "Blockchain Health Records",
                description: "Secure, immutable health records stored on blockchain technology ensuring privacy, accessibility, and tamper-proof medical history.",
                color: "blue"
              },
              {
                icon: Bell,
                title: "Smart Reminders System",
                description: "Never miss important appointments or medication schedules with our intelligent reminder system that adapts to your lifestyle.",
                color: "green"
              },
              {
                icon: TrendingUp,
                title: "Analytics Dashboard",
                description: "Track your health trends, monitor vital statistics, and gain valuable insights into your wellness journey with comprehensive analytics.",
                color: "blue"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className={`bg-white rounded-3xl p-8 shadow-xl transition-all duration-500 transform hover:-translate-y-4 hover:shadow-2xl cursor-pointer group animate-in fade-in slide-in-from-bottom-5 border-2 ${
                  feature.color === 'green' ? 'border-green-100 hover:border-green-300' : 'border-blue-100 hover:border-blue-300'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
                  feature.color === 'green' ? 'bg-green-100 group-hover:bg-green-200' : 'bg-blue-100 group-hover:bg-blue-200'
                }`}>
                  <feature.icon className={`w-8 h-8 ${feature.color === 'green' ? 'text-green-600' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600">
              Real stories from people we've helped in rural communities
            </p>
          </div>

          <div className="relative bg-white rounded-3xl p-8 shadow-xl">
            <div className="text-center">
              <div className="text-6xl text-green-200 mb-4">"</div>
              <p className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                {testimonials[currentTestimonial].text}
              </p>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</div>
                  <div className="text-gray-600">{testimonials[currentTestimonial].location}</div>
                </div>
              </div>
            </div>
            
            {/* Testimonial indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-green-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section id="about" className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-5">
            Ready to Transform Rural Healthcare?
          </h2>
          <p className="text-xl md:text-2xl mb-10 opacity-90 leading-relaxed animate-in fade-in slide-in-from-bottom-5" style={{animationDelay: '200ms'}}>
            Join thousands of users who are already experiencing better healthcare access 
            through our platform. Take the first step towards a healthier future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setIsChatOpen(true)}
              className="bg-white text-green-600 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl animate-in fade-in slide-in-from-bottom-5"
              style={{animationDelay: '400ms'}}
            >
              Start Your Health Journey
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-5"
              style={{animationDelay: '600ms'}}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-green-500 p-2 rounded-full">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-green-400">SehatSathi</span>
              </div>
              <p className="text-gray-400">
                Transforming rural healthcare with AI & Blockchain technology.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <div className="space-y-2">
                {['Home', 'Features', 'Testimonials', 'About'].map(link => (
                  <button 
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="block text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Get Started</h4>
              <button 
                onClick={() => setIsChatOpen(true)}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full transition-colors mb-2 block"
              >
                Try Chat Bot
              </button>
              <button 
                onClick={() => setIsAnalyticsOpen(true)}
                className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-white px-6 py-2 rounded-full transition-colors block"
              >
                View Demo
              </button>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 SehatSathi. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Made with <span className="text-green-400 font-semibold">❤️ Emergent</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Chat Modal */}
      <ChatBox isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      
      {/* Analytics Modal */}
      <AnalyticsModal isOpen={isAnalyticsOpen} onClose={() => setIsAnalyticsOpen(false)} />

      {/* Floating Action Button */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 z-30 animate-bounce"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;
