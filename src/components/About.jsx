const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center text-green-800 mb-8">About FarmConnect</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-700 mb-6">
            FarmConnect is revolutionizing the way Indian farming products reach consumers. 
            We eliminate middlemen to create a direct connection between farmers and customers.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-12">
            <div className="bg-green-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-green-800 mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To empower farmers by providing them direct market access and to offer consumers 
                fresh, authentic Indian farming products at fair prices.
              </p>
            </div>
            
            <div className="bg-amber-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-amber-800 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                Creating a sustainable ecosystem where farmers get fair compensation and 
                consumers receive quality products directly from source.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-green-800 mt-8 mb-4">Why Choose FarmConnect?</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>Direct farmer-to-consumer marketplace</li>
            <li>No middlemen, better prices</li>
            <li>100% authentic Indian farming products</li>
            <li>Fresh and organic produce</li>
            <li>Support local farming communities</li>
            <li>Transparent pricing and quality</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;