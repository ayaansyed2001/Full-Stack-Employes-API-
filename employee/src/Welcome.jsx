import Header from './Header';
import './App.css';

function Welcome() {
  return (
    <div className="fixed inset-0 flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-200 to-yellow-200 pt-24">
        <div className="backdrop-blur-xl bg-white/30 rounded-2xl shadow-2xl p-8 flex flex-col items-center max-w-lg w-full mx-4 border border-white/40">
          <h1 className="text-3xl sm:text-5xl font-bold text-purple-800 mb-6 transition hover:text-pink-600 cursor-pointer">
            Welcome
          </h1>
          <p className="text-lg sm:text-xl text-pink-700 mb-4 text-center max-w-md">
            Manage your employees efficiently and easily with our Employee Management System.
          </p>
          <a
            href="/register"
            className="bg-pink-600 text-white px-6 py-2 rounded shadow hover:bg-yellow-500 transition font-semibold focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
