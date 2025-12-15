import { itsMinerDocs } from "@/constant/constant";

export default function DocumentationDashboard() {
  const documentations = [
    {
      id: "itsminer",
      title: "ItsMiner Documentation",
      description: "Complete guide for ItsMiner cryptocurrency mining management platform",
      topics: itsMinerDocs.topics.length,
      status: "Available",
      color: "bg-blue-500"
    },
    {
      id: "coming-soon",
      title: "Additional Documentation",
      description: "More documentation will be available soon",
      topics: 0,
      status: "Coming Soon",
      color: "bg-gray-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Documentation Hub
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access comprehensive guides, tutorials, and documentation for all our products and services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {documentations.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <div className={`h-2 ${doc.color}`}></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {doc.title}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    doc.status === "Available" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {doc.status}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {doc.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {doc.topics} topics
                  </span>
                  
                  {doc.status === "Available" ? (
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                      View Documentation
                    </button>
                  ) : (
                    <button 
                      disabled 
                      className="bg-gray-300 text-gray-500 px-4 py-2 rounded-md text-sm font-medium cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Quick Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {itsMinerDocs.topics.length}
              </div>
              <div className="text-gray-600">Total Topics</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {itsMinerDocs.topics.reduce((acc, topic) => acc + (topic.items?.length || 0), 0)}
              </div>
              <div className="text-gray-600">Total Articles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">1</div>
              <div className="text-gray-600">Documentation Sets</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}