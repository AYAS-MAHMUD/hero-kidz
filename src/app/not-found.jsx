import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
      {/* 404 Text */}
      <h1 className="text-7xl font-bold text-primary">404</h1>

      <h2 className="text-2xl text-gray-500 font-semibold mt-4">
        Oops! Page not found
      </h2>

      <p className="text-gray-500 mt-2">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link href="/">
        <button className="btn bg-amber-500 p-4 btn-primary text-primary mt-6">
          Go Back Home
        </button>
      </Link>
    </div>
  );
}