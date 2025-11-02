'use client';

import { Suspense } from 'react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
        {/* Home Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden pt-20">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden" suppressHydrationWarning>
            <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
          </div>
          
          <div className="container mx-auto px-4 z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="md:w-1/2 text-gray-800 mb-10 md:mb-0 animate-fadeIn">
                <div className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500 via-pink-500 to-orange-500 rounded-full mb-6 shadow-2xl transform hover:scale-105 transition-all">
                  <span className="font-bold text-lg text-white">Fadi Hamad</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-gray-900">
                  I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 via-pink-600 to-orange-600">Full Stack Developer</span>
                </h1>
                <p className="text-lg md:text-xl mb-8 text-gray-700 max-w-xl leading-relaxed">
                  Experienced full-stack developer skilled in creating visually appealing front-end interfaces and robust back-end systems. Passionate about building efficient, scalable applications with clean code.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-pink-600 hover:from-cyan-600 hover:to-pink-700 rounded-xl transition-all font-bold shadow-2xl transform hover:translate-y-[-3px] hover:scale-105 text-white">
                    View Projects
                  </a>
                  <a href="#about" className="px-8 py-4 border-2 border-gray-800 hover:bg-gray-800 hover:text-white rounded-xl transition-all font-bold backdrop-blur-sm transform hover:translate-y-[-3px] text-gray-800 shadow-lg">
                    About Me
                  </a>
                </div>
              </div>
              <div className="md:w-1/2 flex justify-center animate-fadeIn animation-delay-500">
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gray-300 shadow-2xl transform hover:scale-105 transition-all duration-500" style={{ borderRadius: '55% 45% 55% 45%' }} suppressHydrationWarning>
                  <img 
                    src="/images/profile1.jpg" 
                    alt="Fadi Hamad - Full Stack Developer" 
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 20%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-pink-600 bg-clip-text text-transparent">About Me</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">Get to know me better</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border-2 border-transparent hover:border-cyan-500/30 transition-all">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">My introduction</h3>
                <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                  I am a computer engineering student with expertise in full-stack development. With a strong foundation in both front-end and back-end technologies, I build responsive, user-friendly web applications. My approach combines technical skills with problem-solving abilities to deliver high-quality solutions.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center p-4 rounded-xl bg-gradient-to-br from-cyan-50 to-pink-50">
                    <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-pink-600 bg-clip-text text-transparent mb-2">0+</div>
                    <div className="text-sm text-gray-700 font-medium">Years Experience</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-gradient-to-br from-pink-50 to-orange-50">
                    <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-2">15+</div>
                    <div className="text-sm text-gray-700 font-medium">Projects Completed</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-gradient-to-br from-orange-50 to-cyan-50">
                    <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-cyan-600 bg-clip-text text-transparent mb-2">0+</div>
                    <div className="text-sm text-gray-700 font-medium">Happy Clients</div>
                  </div>
                </div>
              </div>
                
                <div className="space-y-6">
                {/* Frontend Skills */}
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-xl border-2 border-cyan-500/20">
                  <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                    <span className="w-2 h-8 bg-gradient-to-b from-cyan-500 to-pink-500 rounded-full"></span>
                    Frontend
                  </h3>
                  <div className="space-y-4">
                  <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">HTML/CSS</span>
                        <span className="text-sm font-bold text-cyan-600">95%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-500 to-pink-500 h-3 rounded-full shadow-lg" style={{ width: '95%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">JavaScript</span>
                        <span className="text-sm font-bold text-cyan-600">90%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-500 to-pink-500 h-3 rounded-full shadow-lg" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">React</span>
                        <span className="text-sm font-bold text-cyan-600">85%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-500 to-pink-500 h-3 rounded-full shadow-lg" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                  <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">TypeScript</span>
                        <span className="text-sm font-bold text-cyan-600">80%</span>
                    </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-500 to-pink-500 h-3 rounded-full shadow-lg" style={{ width: '80%' }}></div>
                    </div>
                    </div>
                    </div>
                  </div>
                  
                {/* Backend Skills */}
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-xl border-2 border-pink-500/20">
                  <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                    <span className="w-2 h-8 bg-gradient-to-b from-pink-500 to-orange-500 rounded-full"></span>
                    Backend
                  </h3>
                  <div className="space-y-4">
                  <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Node.js</span>
                        <span className="text-sm font-bold text-pink-600">85%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-pink-500 to-orange-500 h-3 rounded-full shadow-lg" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Express</span>
                        <span className="text-sm font-bold text-pink-600">80%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-pink-500 to-orange-500 h-3 rounded-full shadow-lg" style={{ width: '80%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">PHP</span>
                        <span className="text-sm font-bold text-pink-600">75%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-pink-500 to-orange-500 h-3 rounded-full shadow-lg" style={{ width: '75%' }}></div>
                      </div>
                  </div>
                </div>
              </div>
              
                {/* Database & Tools */}
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-xl border-2 border-orange-500/20">
                  <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                    <span className="w-2 h-8 bg-gradient-to-b from-orange-500 to-cyan-500 rounded-full"></span>
                    Database & Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-pink-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">MySQL</span>
                    <span className="px-4 py-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">PostgreSQL</span>
                    <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-cyan-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">MongoDB</span>
                    <span className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-pink-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">Git</span>
                    <span className="px-4 py-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">GitHub</span>
                    <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-cyan-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">Docker</span>
                    <span className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-pink-500 text-white rounded-lg text-xs font-bold shadow-lg transform hover:scale-110 transition-all">Postman</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">Projects</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">Some of my recent work</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Village Management System */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-cyan-500/50 hover:-translate-y-3 border-2 border-transparent hover:border-cyan-500/30">
                <div className="relative overflow-hidden h-56">
                  <img src="/images/village-management.png" alt="Village Management System" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-pink-500 rounded-xl mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Village Management System</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    A streamlined approach to managing and displaying demographic, geographical, and administrative details of various villages with real-time chat feature.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-cyan-700 rounded-lg text-xs font-semibold border border-cyan-500/30">React</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-pink-700 rounded-lg text-xs font-semibold border border-pink-500/30">Node.js</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-cyan-500/20 text-orange-700 rounded-lg text-xs font-semibold border border-orange-500/30">GraphQL</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-cyan-700 rounded-lg text-xs font-semibold border border-cyan-500/30">MySQL</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-pink-700 rounded-lg text-xs font-semibold border border-pink-500/30">WebSocket</span>
                  </div>
                </div>
              </div>
              
              {/* Rent It Out */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-pink-500/50 hover:-translate-y-3 border-2 border-transparent hover:border-pink-500/30">
                <div className="relative overflow-hidden h-56">
                  <img src="/images/rent-it-out.png" alt="Rent It Out" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Rent It Out</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    A comprehensive car rental platform designed to connect users with vehicles for rent seamlessly with modular architecture.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-pink-700 rounded-lg text-xs font-semibold border border-pink-500/30">Flutter</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-cyan-500/20 text-orange-700 rounded-lg text-xs font-semibold border border-orange-500/30">Node.js</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-cyan-700 rounded-lg text-xs font-semibold border border-cyan-500/30">MySQL</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-pink-700 rounded-lg text-xs font-semibold border border-pink-500/30">RESTful API</span>
                  </div>
                </div>
              </div>
              
              {/* Event Planner */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-orange-500/50 hover:-translate-y-3 border-2 border-transparent hover:border-orange-500/30">
                <div className="relative overflow-hidden h-56">
                  <img src="/images/event-planner.png" alt="Event Planner" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-cyan-500 rounded-xl mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Event Planner</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    A Java-based software application developed to streamline the planning and management of events with advanced testing tools.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-cyan-500/20 text-orange-700 rounded-lg text-xs font-semibold border border-orange-500/30">Java</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-cyan-700 rounded-lg text-xs font-semibold border border-cyan-500/30">PostgreSQL</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-pink-700 rounded-lg text-xs font-semibold border border-pink-500/30">Cucumber</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-cyan-500/20 text-orange-700 rounded-lg text-xs font-semibold border border-orange-500/30">JaCoCo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section id="certificates" className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">Certificates</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">My professional certifications</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-cyan-500/50 hover:-translate-y-3 border-2 border-transparent hover:border-cyan-500/30">
                <div className="relative overflow-hidden">
                  <img src="/images/fornt1.png" alt="Front End Web Developer Certificate" className="w-full h-64 object-cover transform hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Front End Web Developer</h3>
                  <p className="text-gray-500 mb-4 font-semibold">Issued by Udacity - 2025</p>
                  <a href="https://www.udacity.com/certificate/e/00fa8c48-edf1-11ef-aebf-8f2c72cb2f87" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-pink-600 hover:from-cyan-600 hover:to-pink-700 text-white rounded-xl transition-all font-bold shadow-2xl transform hover:translate-y-[-3px] hover:scale-105">
                    View Certificate
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-pink-500/50 hover:-translate-y-3 border-2 border-transparent hover:border-pink-500/30">
                <div className="relative overflow-hidden">
                  <img src="/images/problem.jpeg" alt="Problem Solving Certificate" className="w-full h-64 object-cover transform hover:scale-110 transition-transform duration-500" style={{ objectPosition: 'center 10%' }} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Problem Solving (Basic)</h3>
                  <p className="text-gray-500 mb-4 font-semibold">Issued by HackerRank - 2024</p>
                  <a href="https://www.hackerrank.com/certificates/iframe/daf31c625f0d" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-600 hover:from-pink-600 hover:to-orange-700 text-white rounded-xl transition-all font-bold shadow-2xl transform hover:translate-y-[-3px] hover:scale-105">
                    View Certificate
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Suspense>
    </main>
  );
}
