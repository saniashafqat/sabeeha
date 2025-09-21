// app/page.jsx

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col md:flex-row items-center justify-center p-8 gap-10">
      {/* Left Side - Image */}
      <div className="flex-shrink-0">
        <img
          src="/profile.jpg"
          alt="AI Engineer"
          className="w-60 h-60 object-cover rounded-full shadow-xl border-4 border-white"
        />
      </div>

      {/* Right Side - Intro */}
      <div className="text-center md:text-left max-w-xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">I'm an AI Engineer</h1>
        <p className="text-gray-600 text-lg">
          I design and develop intelligent systems that can learn, reason, and make decisions.
          From machine learning models to deep neural networks, I bring data to life.
        </p>
      </div>
    </main>
  );
};

export default Home;
