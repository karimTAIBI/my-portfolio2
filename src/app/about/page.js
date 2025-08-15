import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Me</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I'm a passionate Full Stack Developer with a love for creating innovative 
              web solutions that make a difference in people's lives.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Image */}
            <div className="relative">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/about-image.jpg"
                  alt="About Me"
                  fill
                  className="object-cover"
                />
                {/* Fallback */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-600 flex items-center justify-center">
                  <div className="text-white text-center">
                    <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <p className="text-lg font-semibold">About Me</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">My Story</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I started my journey in web development over 3 years ago, driven by a curiosity 
                  to understand how the digital world works. What began as a hobby quickly turned 
                  into a passion, and now I'm fortunate enough to call it my career.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I specialize in building modern web applications using React, Next.js, Node.js, 
                  and various other cutting-edge technologies. My approach combines technical 
                  expertise with creative problem-solving to deliver solutions that not only work 
                  flawlessly but also provide exceptional user experiences.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  When I'm not coding, you can find me exploring new technologies, contributing 
                  to open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>

              {/* Skills Preview */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">What I Do</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Frontend Development</h4>
                    <p className="text-sm text-gray-600">React, Next.js, TypeScript, Tailwind CSS</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Backend Development</h4>
                    <p className="text-sm text-gray-600">Node.js, Express, Python, Django</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Database & Cloud</h4>
                    <p className="text-sm text-gray-600">MongoDB, PostgreSQL, AWS, Vercel</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">Tools & Others</h4>
                    <p className="text-sm text-gray-600">Git, Docker, Figma, Agile</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">My Journey</h2>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">2023</span>
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Senior Full Stack Developer</h3>
                <p className="text-gray-600 mb-2">Tech Company Inc.</p>
                <p className="text-gray-600">
                  Leading development of enterprise web applications, mentoring junior developers, 
                  and implementing best practices across the team.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">2022</span>
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Full Stack Developer</h3>
                <p className="text-gray-600 mb-2">Startup XYZ</p>
                <p className="text-gray-600">
                  Built and maintained multiple web applications, worked with modern frameworks, 
                  and collaborated with cross-functional teams.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">2021</span>
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Junior Developer</h3>
                <p className="text-gray-600 mb-2">Digital Agency</p>
                <p className="text-gray-600">
                  Started my professional journey, learning the ropes of web development 
                  and working on client projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Education</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bachelor of Computer Science</h3>
              <p className="text-gray-600 mb-2">University of Technology</p>
              <p className="text-gray-600 mb-4">2018 - 2021</p>
              <p className="text-gray-600">
                Studied computer science fundamentals, algorithms, data structures, 
                and software engineering principles.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Web Development Bootcamp</h3>
              <p className="text-gray-600 mb-2">Coding Academy</p>
              <p className="text-gray-600 mb-4">2021</p>
              <p className="text-gray-600">
                Intensive 12-week program covering modern web development technologies 
                and best practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
