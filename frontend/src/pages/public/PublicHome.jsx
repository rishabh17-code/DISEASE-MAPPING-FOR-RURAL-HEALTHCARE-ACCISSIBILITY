import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Users, Activity, ChevronRight, AlertTriangle } from "lucide-react"; 
import Navbar from "../../components/Navbar.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import ErrorMessage from "../../components/ErrorMessage.jsx";
import useFetch from "../../hooks/useFetch.js";
import { getAllVillages, getAllDiseases, getDashboardStats } from "../../services/admin.service.js";

const PublicHome = () => {
  const [searchState, setSearchState] = useState("");
  const [searchDistrict, setSearchDistrict] = useState("");

  const { data: stats } = useFetch(getDashboardStats);
  const { data: villages, loading: vLoading, error: vError, refetch } = useFetch(
    () => getAllVillages({ state: searchState, district: searchDistrict }),
    [searchState, searchDistrict]
  );
  const { data: diseases } = useFetch(getAllDiseases);

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-[64px]">{/* Halka bluish-white background */}
      <Navbar />

      {/* ── Modern Hero Section ──────────────────────────────────────────── */}
      <div className="relative bg-[#0f172a] py-20 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            📍 Real-time Health Mapping
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Bridging the Gap in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              Rural Healthcare
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-10 leading-relaxed">
            Monitor disease outbreaks, track healthcare worker deployment, and access medical infrastructure data across rural India.
          </p>

          {/* Search Box Integration */}
          <div className="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-100">
              <MapPin className="text-gray-400 mr-2" size={20} />
              <input
                type="text"
                placeholder="State (e.g. Uttar Pradesh)"
                value={searchState}
                onChange={(e) => setSearchState(e.target.value)}
                className="w-full py-3 text-gray-700 outline-none text-sm font-medium"
              />
            </div>
            <div className="flex-1 flex items-center px-4">
              <Search className="text-gray-400 mr-2" size={20} />
              <input
                type="text"
                placeholder="District (e.g. Lucknow)"
                value={searchDistrict}
                onChange={(e) => setSearchDistrict(e.target.value)}
                className="w-full py-3 text-gray-700 outline-none text-sm font-medium"
              />
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-10">
        {/* ── Stats Ribbon ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Villages Covered", value: stats?.totalVillages, icon: MapPin, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Diseases Tracked", value: diseases?.length, icon: Activity, color: "text-red-600", bg: "bg-red-50" },
            { label: "Active Workers", value: stats?.totalWorkers, icon: Users, color: "text-green-600", bg: "bg-green-50" },
          ].map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className={`p-4 rounded-xl ${s.bg} ${s.color}`}>
                <s.icon size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{s.value || "0"}</p>
                <p className="text-sm text-gray-500 font-medium">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Villages Grid ──────────────────────────────────────────────── */}
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Explore Villages</h2>
          <span className="text-sm text-blue-600 font-semibold cursor-pointer hover:underline">View Map View</span>
        </div>

        {vLoading && <LoadingSpinner />}
        {vError && <ErrorMessage message={vError} onRetry={refetch} />}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {villages?.map((v) => (
            <Link
              key={v._id}
              to={`/village/${v._id}`}
              className="group bg-white rounded-2xl border border-gray-100 p-6 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                  <MapPin className="text-gray-400 group-hover:text-blue-500" size={20} />
                </div>
                <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${v.assignedHealthWorker ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {v.assignedHealthWorker ? 'Covered' : 'Pending'}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-1">{v.villageName}</h3>
              <p className="text-sm text-gray-500 mb-4">{v.district}, {v.state}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-xs text-gray-600">
                  <Users size={14} className="mr-2" />
                  <span>Pop: {v.population?.toLocaleString()}</span>
                </div>
                {v.activeDiseases?.length > 0 && (
                  <div className="flex items-center text-xs text-red-500 font-medium">
                    <AlertTriangle size={14} className="mr-2" />
                    <span>{v.activeDiseases.length} Outbreaks</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                <span className="text-xs font-semibold text-blue-600">View Analytics</span>
                <ChevronRight size={16} className="text-blue-600" />
              </div>
            </Link>
          ))}
        </div>

        {/* ── Disease Registry ─────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Disease Tracking Registry</h2>
            <p className="text-gray-500 text-sm">Symptoms and severity levels as reported by field workers.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {diseases?.map((d) => (
              <div key={d._id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-md transition-all cursor-default">
                <div className={`w-8 h-1 rounded-full mb-3 ${
                  d.severity === "Critical" ? "bg-red-500" : "bg-yellow-500"
                }`}></div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">{d.name}</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-2 tracking-tighter">{d.category}</p>
                <div className="flex flex-wrap gap-1">
                  {d.symptoms?.slice(0, 2).map((s, idx) => (
                    <span key={idx} className="text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded-md text-gray-600">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicHome;