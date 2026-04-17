import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] px-4">

      <div className="text-center space-y-6 max-w-md">

        {/* Big Error Code */}
        <h1 className="text-6xl font-bold text-green-500">404</h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-white">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400">
          Could not find the requested resource. It might have been moved or deleted.
        </p>

        {/* Button */}
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
        >
          Return Home
        </Link>

      </div>

    </div>
  );
}