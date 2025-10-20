import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <div className="navbar bg-base-100 shadow-lg">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Demo App</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li><a>Home</a></li>
            <li><a>About</a></li>
            <li><a>Contact</a></li>
          </ul>
          <ThemeToggle />
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero min-h-[500px] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Hello there!</h1>
            <p className="py-6">
              Welcome to this demo web application built with Next.js and DaisyUI.
              Explore the beautiful components and themes below.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Fast Performance</h2>
              <p>Built with Next.js for optimal speed and SEO.</p>
              <div className="card-actions justify-end">
                <button className="btn btn-primary btn-sm">Learn More</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Beautiful UI</h2>
              <p>Styled with DaisyUI components for a modern look.</p>
              <div className="card-actions justify-end">
                <button className="btn btn-secondary btn-sm">Learn More</button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">TypeScript</h2>
              <p>Fully typed for better developer experience.</p>
              <div className="card-actions justify-end">
                <button className="btn btn-accent btn-sm">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div className="stat">
          <div className="stat-title">Downloads</div>
          <div className="stat-value">31K</div>
          <div className="stat-desc">Jan 1st - Feb 1st</div>
        </div>

        <div className="stat">
          <div className="stat-title">New Users</div>
          <div className="stat-value">4,200</div>
          <div className="stat-desc">↗︎ 400 (22%)</div>
        </div>

        <div className="stat">
          <div className="stat-title">New Registers</div>
          <div className="stat-value">1,200</div>
          <div className="stat-desc">↘︎ 90 (14%)</div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="hero min-h-[300px] bg-primary text-primary-content">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
            <p className="mb-6">Join thousands of developers using our platform.</p>
            <div className="flex gap-4 justify-center">
              <button className="btn btn-secondary">Sign Up</button>
              <button className="btn btn-ghost">Learn More</button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-200 text-base-content">
        <aside>
          <p className="font-bold">
            Demo Web App
          </p>
          <p>Built with Next.js and DaisyUI</p>
          <p>Copyright © 2025 - All rights reserved</p>
        </aside>
      </footer>
    </div>
  );
}
