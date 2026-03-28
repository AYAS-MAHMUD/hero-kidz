export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      
      <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>

      <h1 className="mt-6 text-2xl font-mono animate-pulse">
        Loading...
      </h1>

      <p className="text-gray-400 mt-2">
        Preparing your experience 🚀
      </p>
    </div>
  );
}