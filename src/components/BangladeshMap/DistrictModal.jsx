"use client";

const DistrictModal = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
        
        {/* Background Pattern/Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-white/50 pointer-events-none" />

        {/* Modal Header */}
        <div className="relative bg-gradient-to-r from-teal-600 to-emerald-600 p-5 text-white flex justify-between items-center shadow-md">
          <div>
            <h2 className="text-2xl font-black tracking-tight">{data.name}</h2>
            <p className="text-teal-100 text-xs uppercase tracking-wider font-semibold opacity-80">District Details</p>
          </div>
          {/* Close Button */}
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-1 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Body */}
        <div className="relative p-6 max-h-[60vh] overflow-y-auto custom-scrollbar space-y-6">
          
          {/* Hero Info */}
          <div className="bg-teal-50/80 p-4 rounded-xl border border-teal-100 shadow-sm">
            <p className="text-teal-900 italic font-medium text-center">
              &ldquo;{data.info}&rdquo;
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/60 p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">বিভাগ</p>
              <p className="text-gray-800 font-semibold">{data.division}</p>
            </div>
            <div className="bg-white/60 p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">স্থাপিত</p>
              <p className="text-gray-800 font-semibold">{data.established}</p>
            </div>
            <div className="bg-white/60 p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">আয়তন</p>
              <p className="text-gray-800 font-semibold">{data.area}</p>
            </div>
            <div className="bg-white/60 p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">বিখ্যাত</p>
              <p className="text-gray-800 font-semibold text-sm">{data.famous_for}</p>
            </div>
          </div>

          {/* Lists */}
          <div className="space-y-4">
            <div>
              <h3 className="flex items-center text-teal-700 font-bold mb-2">
                <span className="bg-teal-100 p-1 rounded mr-2">📍</span>
                উপজেলা ({data.upazilas.count}টি)
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.upazilas.list.slice(0, 8).map((upazila, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md border border-gray-200">
                    {upazila}
                  </span>
                ))}
                {data.upazilas.list.length > 8 && (
                  <span className="px-2 py-1 bg-gray-50 text-gray-400 text-xs rounded-md">
                    +{data.upazilas.list.length - 8} more
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="flex items-center text-teal-700 font-bold mb-2">
                  <span className="bg-teal-100 p-1 rounded mr-2">🏞️</span>
                  দর্শনীয় স্থান
                </h3>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {data.tourist_spots.map((spot, i) => (
                    <li key={i}>{spot}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="flex items-center text-teal-700 font-bold mb-2">
                  <span className="bg-teal-100 p-1 rounded mr-2">🌟</span>
                  বিখ্যাত ব্যক্তিত্ব
                </h3>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {data.notable_people.map((person, i) => (
                    <li key={i}>{person}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative p-4 bg-gray-50/80 border-t border-gray-100 text-right backdrop-blur-sm">
          <button
            onClick={onClose}
            className="bg-white text-teal-700 border border-teal-200 px-6 py-2 rounded-lg font-medium hover:bg-teal-50 hover:border-teal-300 transition-all shadow-sm active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DistrictModal;
