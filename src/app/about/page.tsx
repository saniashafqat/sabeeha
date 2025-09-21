// app/about/page.jsx

const About = () => {
  return (
    <main className="min-h-screen bg-white p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-blue-700">About Me</h1>
      
      <img
        src="/about-ai.jpg"
        alt="AI Engineering"
        className="w-full max-w-3xl rounded-lg shadow-md mb-6 mx-auto"
      />
      
      <p className="text-gray-700 leading-relaxed">
        I'm an AI Engineer with experience in developing scalable machine learning models,
        deep learning pipelines, and intelligent automation tools. I specialize in Python,
        TensorFlow, PyTorch, and data-driven decision making.
        <br /><br />
        My passion lies in applying AI to solve real-world problems in fields such as healthcare,
        finance, and education. I love transforming data into actionable insights and building
        systems that learn and improve over time.
      </p>
    </main>
  );
};

export default About;
