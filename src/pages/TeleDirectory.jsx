var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, useEffect } = React;
var { Link } = ReactRouterDOM;
var { Search, Phone, Users, AlertCircle } = LucideReact;
const teleDirectoryData = window.teleDirectoryData;


function TeleDirectory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [allDepartments, setAllDepartments] = useState([]);
  const [totalContacts, setTotalContacts] = useState(0);

  useEffect(() => {
    // Prepare departments
    const departments = teleDirectoryData.departments.map(dept => ({
      ...dept,
      contacts: dept.contacts.map(contact => ({
        ...contact,
        department: dept.name
      }))
    }));
    
    let totalContactCount = 0;
    
    departments.forEach(dept => {
      totalContactCount += dept.contacts.length;
    });

    setAllDepartments(departments);
    setFilteredDepartments(departments);
    setTotalContacts(totalContactCount);
  }, []);

  useEffect(() => {
    // Filter departments based on search term
    let filtered = allDepartments.filter(dept => {
      // Search filter
      if (!searchTerm) return true;
      
      // Check if department name matches
      if (dept.name.toLowerCase().includes(searchTerm.toLowerCase())) return true;
      
      // Check if any contact matches
      return dept.contacts.some(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (contact.rank && contact.rank.toLowerCase().includes(searchTerm.toLowerCase())) ||
        contact.office.includes(searchTerm) ||
        contact.home.includes(searchTerm)
      );
    });

    // If there's a search term, filter contacts within departments
    if (searchTerm) {
      filtered = filtered.map(dept => ({
        ...dept,
        contacts: dept.contacts.filter(contact =>
          contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contact.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (contact.rank && contact.rank.toLowerCase().includes(searchTerm.toLowerCase())) ||
          contact.office.includes(searchTerm) ||
          contact.home.includes(searchTerm)
        )
      })).filter(dept => dept.contacts.length > 0);
    }

    setFilteredDepartments(filtered);
  }, [searchTerm, allDepartments]);

  const getFilteredContactsCount = () => {
    return filteredDepartments.reduce((total, dept) => total + dept.contacts.length, 0);
  };

  const clearFilters = () => {
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-x-hidden">
      {/* Military Background Pattern */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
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
        <div className="w-full px-4 py-8">
          {/* Header Section with Search & Emergency Contacts */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-6 items-stretch">
              {/* Search and Filter Section - Reduced Width */}
              <div className="lg:w-96">
                <h2 className="text-2xl font-bold text-emerald-900 mb-2 flex items-center gap-3">
                  <Search className="w-7 h-7" />
                  Search Contacts
                </h2>
                
                {/* Search Bar */}
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search contacts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors text-base"
                  />
                </div>

                {/* Filter Results - Below Search */}
                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-600">
                    {getFilteredContactsCount()} of {totalContacts} contacts
                    {searchTerm && <span className="text-emerald-600 font-medium ml-1">(Filtered)</span>}
                  </div>
                  {searchTerm && (
                    <button
                      onClick={clearFilters}
                      className="px-3 py-1 bg-gray-500 text-white rounded text-xs hover:bg-gray-600 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Emergency Contacts - Horizontal Layout */}
              <div className="flex-1">
                <h2 className="text-xl font-bold text-red-800 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Emergency Contacts
                </h2>
                <div className="flex gap-4 flex-wrap">
                  {teleDirectoryData.emergencyContacts.map((emergency, idx) => (
                    <div key={`emergency-${emergency.service}-${emergency.number}-${idx}`} className="bg-red-50 border border-red-200 rounded p-2 min-w-0 flex-shrink-0">
                      <div className="text-red-800 font-bold text-base whitespace-nowrap">{emergency.service}</div>
                      <div className="text-sm font-bold text-red-600">{emergency.number}</div>
                      <div className="text-xs text-gray-600 truncate">{emergency.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Layout - Full Width */}
          <div className="space-y-6">
            {/* Branch Cards Grid */}
            {filteredDepartments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredDepartments.map((department, deptIdx) => (
                    <div key={`dept-${department.id}-${deptIdx}`} className="bg-white rounded-2xl shadow-lg border border-emerald-200 overflow-hidden flex flex-col">
                      {/* Branch Header */}
                      <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 border-b border-emerald-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h2 className="text-xl font-bold text-emerald-900 flex items-center gap-2">
                              <Users className="w-6 h-6" />
                              {department.name}
                            </h2>
                          </div>
                          <div className="text-3xl text-emerald-600">
                            📋
                          </div>
                        </div>
                      </div>

                      {/* Contacts List within Card - Fixed scrolling and footer positioning */}
                      <div className="p-4 flex-grow flex flex-col">
                        <div className="space-y-3 flex-grow overflow-y-auto max-h-96">
                          {department.contacts.map((contact, idx) => (
                            <div key={`${department.id}-${contact.name}-${contact.designation}-${idx}`} className="p-3 rounded-lg border border-gray-200 hover:bg-emerald-50 hover:border-emerald-200 transition-all duration-200">
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    {contact.rank && (
                                      <span className="text-lg bg-emerald-100 text-emerald-800 px-2 py-1 rounded font-medium">
                                        {contact.rank}
                                      </span>
                                    )}
                                  </div>
                                  {/* Modified to remove comma and only show comma if there are honors */}
                                  <h3 className="font-bold text-emerald-900 text-lg">
                                    {contact.name}
                                    {contact.honors && <span>, {contact.honors}</span>}
                                  </h3>
                                  {/* {contact.honors && (
                                    <div className="mb-1">
                                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">
                                        {contact.honors}
                                      </span>
                                    </div>
                                  )} */}
                                  <p className="text-emerald-700 font-medium text-sm mb-2">{contact.designation}</p>
                                  
                                  <div className="flex flex-wrap gap-4 text-xs">
                                    <div className="flex items-center gap-1">
                                      <Phone className="w-3 h-3 text-blue-600" />
                                      <span className="text-gray-600">Office:</span>
                                      <span className="text-blue-600 font-medium">{contact.office}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Phone className="w-3 h-3 text-green-600" />
                                      <span className="text-gray-600">Home:</span>
                                      <span className="text-green-600 font-medium">{contact.home}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Branch Footer - Positioned at the bottom */}
                      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 mt-auto">
                        <div className="text-xs text-gray-500 text-center">
                          {department.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* No Results State */
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No branches found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search terms or filters to find what you're looking for.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>

          {/* Back to Portal */}
          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              ← Back to Portal
            </Link>
          </div>
        </div>
        
        <SophisticatedFooter />
      </div>
    </div>
  );
}



