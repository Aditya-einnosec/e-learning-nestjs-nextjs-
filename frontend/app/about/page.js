export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">About Us</h1>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Welcome to Our E-Learning Platform</h2>
        <p className="text-gray-600 mb-6">
          We are dedicated to providing high-quality online education to learners around the world.
          Our platform offers a wide range of courses designed to help you acquire new skills and advance your career.
        </p>
        <p className="text-gray-600 mb-6">
          Our mission is to make learning accessible, engaging, and effective for everyone, regardless of their location or background.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be the leading online learning platform that empowers individuals to reach their full potential through continuous learning and skill development.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Our Values</h3>
            <ul className="text-gray-600 list-disc list-inside">
              <li>Excellence in education</li>
              <li>Innovation in learning methods</li>
              <li>Inclusivity and accessibility</li>
              <li>Continuous improvement</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
