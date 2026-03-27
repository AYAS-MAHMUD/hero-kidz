import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content">
      
      {/* Top Section */}
      <div className="footer p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">🚀 MyApp</h2>
          <p className="mt-2">
            Building modern and scalable web applications with love ❤️
          </p>
        </div>

        {/* Company */}
        <div>
          <span className="footer-title">Company</span>
          <Link href="/about" className="link link-hover">About us</Link>
          <Link href="/contact" className="link link-hover">Contact</Link>
          <Link href="/careers" className="link link-hover">Careers</Link>
          <Link href="/blog" className="link link-hover">Blog</Link>
        </div>

        {/* Services */}
        <div>
          <span className="footer-title">Services</span>
          <a className="link link-hover">Web Development</a>
          <a className="link link-hover">UI/UX Design</a>
          <a className="link link-hover">SEO Optimization</a>
          <a className="link link-hover">Consulting</a>
        </div>

        {/* Newsletter */}
        <div>
          <span className="footer-title">Newsletter</span>
          <p className="mb-2">Subscribe to get updates</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="input input-bordered w-full"
            />
            <button className="btn btn-primary">Join</button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-base-300 px-10 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Copyright */}
        <p>
          © {new Date().getFullYear()} MyApp — All rights reserved
        </p>

        {/* Social Icons */}
        <div className="flex gap-3">
          <a className="btn btn-ghost btn-circle">🌐</a>
          <a className="btn btn-ghost btn-circle">🐦</a>
          <a className="btn btn-ghost btn-circle">📘</a>
          <a className="btn btn-ghost btn-circle">💼</a>
        </div>

      </div>
    </footer>
  );
}