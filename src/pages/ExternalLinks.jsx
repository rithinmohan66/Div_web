var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState } = React;
var { ExternalLink, Globe, Shield, Users, Building, FileText, Settings } = LucideReact;


function ExternalLinks() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const externalLinks = [
    {
      id: 1,
      name: "Army Portal",
      description: "Official Indian Army portal for administrative services",
      url: "", // Replace with actual URL
      category: "Administrative",
      icon: <Shield className="w-6 h-6" />,
      bgColor: "bg-blue-500",
      status: "Active"
    },
    {
      id: 2,
      name: "MS Web",
      description: "Military Secretary web portal for personnel matters",
      url: "", // Replace with actual URL
      category: "Personnel",
      icon: <Users className="w-6 h-6" />,
      bgColor: "bg-green-500",
      status: "Active"
    },
    {
      id: 3,
      name: "Commands",
      description: "Access to various Army Command portals",
      url: "", // Replace with actual URL
      category: "Operational",
      icon: <Building className="w-6 h-6" />,
      bgColor: "bg-purple-500",
      status: "Active"
    },
    {
      id: 4,
      name: "Formation",
      description: "Formation-wise information and resources",
      url: "", // Replace with actual URL
      category: "Organizational",
      icon: <Building className="w-6 h-6" />,
      bgColor: "bg-indigo-500",
      status: "Active"
    },
    {
      id: 5,
      name: "Branches",
      description: "Branch-specific portals and information",
      url: "", // Replace with actual URL
      category: "Organizational",
      icon: <Users className="w-6 h-6" />,
      bgColor: "bg-emerald-500",
      status: "Active"
    },

    {
      id: 7,
      name: "Records",
      description: "Military records and documentation portal",
      url: "", // Replace with actual URL
      category: "Administrative",
      icon: <FileText className="w-6 h-6" />,
      bgColor: "bg-orange-500",
      status: "Active"
    },
    {
      id: 8,
      name: "Misc",
      description: "Miscellaneous utilities and tools",
      url: "", // Replace with actual URL
      category: "Utilities",
      icon: <Settings className="w-6 h-6" />,
      bgColor: "bg-gray-500",
      status: "Active"
    }
  ];

  const categories = ["all", "Administrative", "Personnel", "Operational", "Organizational", "Utilities", "Welfare"];

  const filteredLinks = externalLinks.filter(link => {
    const matchesSearch = link.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         link.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || link.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLinkClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-x-hidden">
      {/* Military Background Pattern */}
      <div className="fixed inset-0 opacity-30 pointer-events-none z-0 bg-pattern">
        <img
          src="./images/mil.webp"
          alt="Military Background"
          className="w-full h-full object-cover mix-blend-overlay"
        />
      </div>
      
      {/* Content with Higher Z-Index */}
      <div className="relative" style={{ zIndex: 10 }}>
        <SimpleHeader />
        <BottomNavigation />
        
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-emerald-800 mb-4 flex items-center justify-center gap-3">
              <Globe className="w-10 h-10" />
              External Links Portal
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Access to intranet and external military resources
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-200">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search links..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              
              {/* Category Filter */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Results Counter */}
            {searchTerm && (
              <div className="mt-4 text-sm text-gray-600">
                Found {filteredLinks.length} result(s) for "{searchTerm}"
              </div>
            )}
          </div>

          {/* Links Grid */}
          {filteredLinks.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLinks.map((link) => (
                <div
                  key={link.id}
                  onClick={() => handleLinkClick(link.url)}
                  className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl hover:border-emerald-300 transition-all duration-300 cursor-pointer group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${link.bgColor} rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200`}>
                      {link.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        link.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {link.status}
                      </span>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition-colors" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-800 transition-colors">
                    {link.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {link.description}
                  </p>
                  
                  {/* Category Tag */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                      {link.category}
                    </span>
                    <span className="text-emerald-600 font-medium text-sm group-hover:text-emerald-800 transition-colors">
                      Access Portal →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* No Results */
            <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-200">
              <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No Links Found</h3>
              <p className="text-gray-600 mb-4">
                No external links match your current search criteria.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Information Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mt-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-emerald-800 mb-4">Important Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Access Requirements</h3>
                <ul className="text-gray-600 space-y-1 text-sm">
                  <li>• Valid military credentials required</li>
                  <li>• Intranet access for internal links</li>
                  <li>• VPN connection may be required</li>
                  <li>• Contact IT support for access issues</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Administrator Notes</h3>
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-blue-800 text-sm">
                    <strong>Note:</strong> To update link URLs, modify the <code>externalLinks</code> array 
                    in <code>Pages/ExternalLinks.jsx</code>. Replace placeholder URLs with actual intranet addresses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sophisticated Footer */}
        <SophisticatedFooter />
      </div>
    </div>
  );
}


