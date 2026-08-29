import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { BookOpen, Target, Sparkles, LineChart } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            <span className="text-xl font-bold text-gray-900">PathFinder AI</span>
          </div>
          <div className="space-x-4">
            <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium">Log in</Link>
            <Link to="/register">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-white -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Your AI-Powered Learning <br className="hidden md:block" /> Journey Starts Here
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
            Stop guessing what to learn next. PathFinder AI analyzes your skills, understands your goals, and creates a perfectly tailored learning path just for you.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 text-lg px-8 py-3 h-auto">Get Started Free</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" className="text-gray-700 text-lg px-8 py-3 h-auto border-gray-300">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Supercharge your career growth</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: 'Personalized Paths', desc: 'Curriculums generated specifically for your career goals.' },
              { icon: Sparkles, title: 'AI Recommendations', desc: 'Smart suggestions on courses and projects that fit your style.' },
              { icon: BookOpen, title: 'Skill Gap Analysis', desc: 'Discover exactly what you need to learn to reach the next level.' },
              { icon: LineChart, title: 'Progress Tracking', desc: 'Visualize your growth with advanced analytics and milestones.' }
            ].map((f, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-100 transition-colors">
                <f.icon className="w-10 h-10 text-indigo-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-200" />
            {[
              { step: '1', title: 'Set Your Goals', desc: 'Tell us where you are and where you want to be.' },
              { step: '2', title: 'Get Your Path', desc: 'AI generates a step-by-step roadmap tailored to you.' },
              { step: '3', title: 'Track Progress', desc: 'Learn, complete milestones, and watch your skills grow.' }
            ].map((s, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg border-4 border-white">
                  {s.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to start? Sign up free</h2>
          <p className="text-indigo-100 mb-10 text-lg">Join thousands of learners accelerating their careers with AI.</p>
          <Link to="/register">
            <Button className="bg-white text-indigo-600 hover:bg-gray-50 text-lg px-8 py-3 h-auto">Create Your Free Account</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
