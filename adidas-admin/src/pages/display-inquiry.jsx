import { useState, useEffect } from 'react';
import Layout from '../../components/layout';
import api from '../../utils/api';
import { Search, ChevronLeft, ChevronRight, ChevronsUpDown, Trash2, Eye } from 'lucide-react';




export default function ManageInquiry() {
  const [inquiry, setInquiry] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");

    // ================= FETCH DATA =================

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/login");
      return;
    }
    getData();
  }, []);
  const getData = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/backend/customer_contact`);
      setInquiry(res.data.result);
      console.log(res.data.result);
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= SEARCH =================

  const filteredInquiry = inquiry.filter((inquiry) => {

    const searchText = search.toLowerCase();

    return (
      inquiry.firstname?.toLowerCase().includes(searchText) ||
      inquiry.lastname?.toLowerCase().includes(searchText) ||
      inquiry.email?.toLowerCase().includes(searchText) ||
      String(inquiry.phone)?.includes(searchText) ||
      inquiry.message?.toLowerCase().includes(searchText)
    );
  });

  // ================= SORTING =================

  const sortedInquiry = [...filteredInquiry].sort((a, b) => {
            if (!sortField) return 0;

    const getValue = (obj, path) => {
        return path.split(".").reduce((acc, key) => acc?.[key], obj);
    };

    const valueA = getValue(a, sortField);
    const valueB = getValue(b, sortField);

    // NUMBER SORTING
    if (!isNaN(valueA) && !isNaN(valueB)) {

        return sortDirection === "asc"
            ? Number(valueA) - Number(valueB)
            : Number(valueB) - Number(valueA);
    }

    // STRING SORTING
    return sortDirection === "asc"
        ? String(valueA ?? "").localeCompare(String(valueB ?? ""))
        : String(valueB ?? "").localeCompare(String(valueA ?? ""));
  });


  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };


  // ================= PAGINATION =================

  const totalPages = Math.ceil(sortedInquiry.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedInquiry = sortedInquiry.slice(startIndex, endIndex);



      // ================= SEARCH HIGHLIGHT =================

  const highlightText = (text, query) => {

    if (!query || !text) return text;

    const regex = new RegExp(`(${query})`, "gi");

    return String(text)
      .split(regex)
      .map((part, index) =>

        part.toLowerCase() === query.toLowerCase() ? (
          <span
            key={index}
            className="bg-blue-200 text-blue-800 px-0.5 rounded"
          >
            {part}
          </span>
        ) : (
          part
        )
      );
  };

  // ================= PAGE NUMBERS =================

  const getPageNumbers = () => {

    let pages = [];

    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }

    return pages;
  };


    // ================= SORT ICON =================

  const SortIcon = ({ field }) => (
    <ChevronsUpDown
      size={15}
      className={`inline ml-1 ${sortField === field ? "text-blue-300" : "text-gray-400"
        }`}
    />
  );

  const hasMatch = (text, query) => {
    if (!query) return false;
    return text.toLowerCase().includes(query.toLowerCase());
  };


  return (
    <div className="p-4 sm:p-6 mt-15 md:ml-[210px]">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-lg px-4 py-3 mb-4">
        <h1 className="text-white text-lg font-bold">Manage Inquiries</h1>
      </div>

      {/* Search */}
      <div className="flex justify-between mb-3">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded px-2 py-1 text-sm bg-white focus:outline-none"
          >
            {[10, 25, 50, 100].map(size => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        <div className="relative w-48 sm:w-64">

          {/* Left Search Icon */}
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          {/* Input */}
          <input
            type="text"
            placeholder="Search something..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full text-sm pl-9 pr-9 py-2 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Right Clear (X) Button */}
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white rounded px-2 py-1 text-xs"
            >
              ✕
            </button>
          )}

        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[700px] text-sm">

          <thead>
            <tr className="border-b border-gray-200 bg-gray-600">
              <th className="px-4 py-3 text-white whitespace-nowrap text-left">Sr. No.</th>

              <th onClick={() => handleSort("first_name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">First Name<SortIcon field="first_name" /></th>

              <th onClick={() => handleSort("last_name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Last Name<SortIcon field="last_name" /></th>

              <th onClick={() => handleSort("email")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Email<SortIcon field="email" /></th>

              <th onClick={() => handleSort("phone")} className="px-4 py-3 text-white cursor-pointer  whitespace-nowrap text-left">Mobile No.<SortIcon field="phone" /></th>

              <th onClick={() => handleSort("message")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Message<SortIcon field="message" /></th>

            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="text-center py-10">
                  Loading...
                </td>
              </tr>
            ) : paginatedInquiry.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-10">
                  No Data Found
                </td>
              </tr>
            ) : (
              paginatedInquiry.map((inquiry, index) => (

                <tr key={inquiry._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>

                  <td className="px-4 py-3 text-left">{startIndex + index + 1}</td>

                  {/* FIRSTNAME */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(inquiry.first_name, search)}</td>

                  {/* LASTNAME */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(inquiry.last_name, search)}</td>

                  {/* EMAIL */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(inquiry.email, search)}</td>

                  {/* MOBILE */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(inquiry.phone, search)}</td>

                  {/* ADDRESS */}

                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        setSelectedAddress(inquiry.message);
                        setIsModalOpen(true);
                      }}
                      className={`p-2 text-xs font-medium rounded transition cursor-pointer ${hasMatch(inquiry.message, search)
                        ? 'bg-blue-200 text-blue-800'
                        : 'bg-gray-600 hover:bg-gray-500 text-white'
                        }`}
                    >
                      <Eye size={14} />
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
        <div className="flex justify-between items-center mt-4">

        <p className="text-sm text-gray-500">
          Showing {startIndex + 1} to{" "}
          {Math.min(endIndex, sortedInquiry.length)}
        </p>

        <div className="flex gap-1">

          <button
            onClick={() =>
              setCurrentPage(currentPage - 1)
            }
            disabled={currentPage === 1}
            className="w-8 h-8 border rounded flex items-center justify-center"
          >
            <ChevronLeft size={15} />
          </button>


          {getPageNumbers().map((page) => (

            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 border rounded
              ${currentPage === page
                  ? "bg-gray-600 text-white"
                  : ""}`}
            >
              {page}
            </button>
          ))}


          <button
            onClick={() =>
              setCurrentPage(currentPage + 1)
            }
            disabled={currentPage === totalPages}
            className="w-8 h-8 border rounded flex items-center justify-center"
          >
            <ChevronRight size={15} />
          </button>

        </div>
      </div>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

            {/* Modal Box */}
            <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-5 relative">

              {/* Title */}
              <h2 className="text-lg font-semibold mb-3 text-gray-800">
                Message Details
              </h2>

              {/* Address Content */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {highlightText(selectedAddress, search)}
              </p>

              {/* Footer Button */}
              <div className="mt-4 text-right">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        )}
    </div>
  );
}

ManageInquiry.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}