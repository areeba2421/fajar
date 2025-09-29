// src/app/page.tsx
export default function NoCodeBuilder() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="bg-teal-600 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-white">NoCode Builder</h1>
          <nav className="space-x-6 font-medium text-white">
            <a href="#" className="hover:text-yellow-200">Home</a>
            <a href="#" className="hover:text-yellow-200">Features</a>
            <a href="#" className="hover:text-yellow-200">Templates</a>
            <a href="#" className="hover:text-yellow-200">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Banner (Pic 1) */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-700">
            Build Stunning Websites <br /> Without Coding
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Create professional, responsive websites in minutes with our drag-and-drop
            tools. Perfect for startups, businesses, and freelancers.
          </p>
          <button className="mt-6 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-500 transition">
            Start Free
          </button>
        </div>
        <img
          src="a.jpg"
          alt="No-Code Banner"
          className="w-full h-72 object-cover rounded-lg shadow-lg"
        />
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-teal-700 mb-10">
            Why Choose NoCode Builder?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow-md text-center hover:shadow-lg transition">
              <span className="text-4xl">🖱️</span>
              <h4 className="mt-3 text-xl font-semibold text-teal-600">Drag & Drop</h4>
              <p className="text-gray-600 mt-2">
                Design your site visually without writing a single line of code.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md text-center hover:shadow-lg transition">
              <span className="text-4xl">📱</span>
              <h4 className="mt-3 text-xl font-semibold text-teal-600">Responsive</h4>
              <p className="text-gray-600 mt-2">
                Optimized for mobile, tablet, and desktop out of the box.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md text-center hover:shadow-lg transition">
              <span className="text-4xl">🎨</span>
              <h4 className="mt-3 text-xl font-semibold text-teal-600">Templates</h4>
              <p className="text-gray-600 mt-2">
                Choose from a library of beautiful, pre-made templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (Pic 2) */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="b.jpg"
          alt="Drag and Drop UI"
          className="w-full h-72 object-cover rounded-lg shadow-lg"
        />
        <div>
          <h3 className="text-2xl font-bold text-teal-700 mb-4">How It Works</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Pick a template that fits your business</li>
            <li>Customize text, images, and branding</li>
            <li>Publish your site instantly</li>
          </ol>
          <button className="mt-6 px-5 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-500 transition">
            Try Demo
          </button>
        </div>
      </section>

      {/* Use Cases (Pic 3) */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-bold text-teal-700 mb-4">Who Can Use It?</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Entrepreneurs & Startups</li>
              <li>Freelancers & Designers</li>
              <li>Small Businesses</li>
              <li>Marketers</li>
              <li>Students & Educators</li>
            </ul>
          </div>
          <img
            src="c.jpg"
            alt="Business Use Cases"
            className="w-full h-72 object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-12">
        <h3 className="text-2xl font-bold text-teal-700">
          Ready to Create Your Website?
        </h3>
        <p className="mt-2 text-gray-600">
          No coding, no hassle. Just creativity.
        </p>
        <button className="mt-4 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-500 transition">
          Get Started Free
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-teal-700 text-white text-center p-4">
        © 2025 NoCode Builder. All rights reserved.
      </footer>
    </div>
  );
}
