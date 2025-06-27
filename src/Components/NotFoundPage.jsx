import { useEffect } from "react";
import { Link } from "react-router";

const NotFoundPage = () => {
  useEffect(() => {
    const stars = document.querySelectorAll(".star");
    stars.forEach((star, index) => {
      const delay = index * 0.2;
      star.style.animation = `float 3s ease-in-out ${delay}s infinite alternate`;
    });
  }, []);

  return (
    <div className="py-6 relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 overflow-hidden">
      {/* Stars background */}
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="star absolute bg-white rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}

      {/* Floating planet */}
      <div className="absolute top-1/4 right-1/4 w-40 h-40 bg-gradient-to-br from-teal-600 to-teal-500 rounded-full shadow-2xl animate-float">
        <div className="absolute top-10 left-10 w-10 h-10 bg-white rounded-full"></div>
        <div className="absolute bottom-5 right-5 w-8 h-8 bg-white rounded-full"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center p-4">
        <div className="space-y-6 max-w-lg">
          {/* Animated rocket */}
          <div className="animate-bounce mx-auto">
            <div className="text-8xl mb-2 animate-pulse">🚀</div>
          </div>

          <h1 className="text-9xl font-extrabold text-white tracking-wider">
            4<span className="text-teal-600 animate-pulse">0</span>4
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            404 - Page Not Found!
          </h2>

          <p className="text-xl text-purple-200 mb-8">
            Oops! The page you're looking for doesn't exist on this server.
            Click the button below to go back to the homepage.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/"
              className="btn bg-teal-600 btn-lg transform transition hover:scale-105 duration-300 shadow-lg">
              🏠 Go Back to Homepage
            </Link>
          </div>
        </div>
      </div>

      {/* Custom animations in style tag */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
          100% {
            transform: translateY(0px) rotate(0deg);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        @keyframes pulse {
          0% {
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0.8;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default NotFoundPage;
