import { useState, useEffect } from 'react';
import Layout from '../../components/layout';
import Image from 'next/image';
import Link from 'next/link';
import api from '../../utils/api';
import { useRouter } from 'next/router';
import { Search, ChevronLeft, ChevronRight, ChevronsUpDown, Pencil, Trash2, Eye } from 'lucide-react';

export default function AboutUsSectionThree() {
  const [aboutUsSectionThree, setAboutUsSectionThree] = useState([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");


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
      const res = await api.get(`/backend/about_three`);
      setAboutUsSectionThree(res.data.result);
      console.log(res.data);
      
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };


  // ================= SEARCH =================

  const filteredaboutussectionthree = aboutUsSectionThree.filter((about) => {

    const searchText = search.toLowerCase();

    return (
      about.heading?.toLowerCase().includes(searchText) ||
      about.btn_text?.toLowerCase().includes(searchText) ||
      about.description?.toLowerCase().includes(searchText)
    );
  });


  // ================= SORTING =================

  const sortedAboutUsSectionThree = [...filteredaboutussectionthree].sort((a, b) => {

    if (!sortField) return 0;

    const valueA = String(a[sortField] || "").toLowerCase();

    const valueB = String(b[sortField] || "").toLowerCase();

    if (sortDirection === "asc") {
      return valueA.localeCompare(valueB);
    } else {
      return valueB.localeCompare(valueA);
    }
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

  const totalPages = Math.ceil(sortedAboutUsSectionThree.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedAboutUsSectionThree = sortedAboutUsSectionThree.slice(startIndex, endIndex);


  // ================= DELETE =================

  const handleDelete = async (id) => {

    const confirmDelete = confirm(
      "Are you sure you want to delete this admin?"
    );

    if (!confirmDelete) return;

    try {

      const data = await api.delete(`/backend/about_three/${id}`);

      // setAboutUsSectionOne(aboutUsSectionOne.filter((about) => about._id !== id));
      getData();
      console.log("Delete Data:", data.data);

    } catch (error) {

      alert("Delete Failed");
    }
  };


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
        <h1 className="text-white text-lg font-bold">About Us Section Three</h1>
        <Link href="/add-about-us-three" className="flex items-center gap-1.5 bg-white hover:bg-gray-200 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors">
          ADD DATA
        </Link>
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
                
                              <th className="px-4 py-3 text-white whitespace-nowrap text-left">Image</th>
                
                              <th onClick={() => handleSort("heading")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Heading<SortIcon field="heading" /></th>
                
                              <th onClick={() => handleSort("btn_text")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Button Text<SortIcon field="btn_text" /></th>
                
                              <th onClick={() => handleSort("description")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Description<SortIcon field="description" /></th>
                
                              {/* <th onClick={() => handleSort("status")} className="px-4 py-3 text-white cursor-pointer">Status<SortIcon field="status" /></th> */}
                
                              <th className="px-4 py-3 text-white">Action</th>
                
                            </tr>
                          </thead>
                          <tbody>
                            {loading ? (
                              <tr>
                                <td colSpan={8} className="text-center py-10">
                                  Loading...
                                </td>
                              </tr>
                            ) : paginatedAboutUsSectionThree.length === 0 ? (
                              <tr>
                                <td colSpan={8} className="text-center py-10">
                                  No Data Found
                                </td>
                              </tr>
                            ) : (
                              paginatedAboutUsSectionThree.map((about, index) => (
                
                                <tr key={about._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>
                
                                  <td className="px-4 py-3 text-left">{startIndex + index + 1}</td>
                
                                  {/* IMAGE */}
                
                                  <td className="px-4 py-3 flex justify-start">
                                    <div
                                      className="w-15 h-15 rounded-full overflow-hidden cursor-pointer"
                                      onClick={() => {
                                        setSelectedImage(
                                          `http://localhost:8000/images/${about.file}`
                                        );
                                        setIsImageModalOpen(true);
                                      }}>
                                      <Image
                                        src={`http://localhost:8000/images/${about.file}`}
                                        width={40}
                                        height={40}
                                        alt="Profile"
                                        unoptimized
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  </td>
                
                                  {/* HEADING */}
                                  <td className="px-4 py-3 text-left">{highlightText(about.heading, search)}</td>
                
                                  {/* BTN_TEXT */}
                                  <td className="px-4 py-3 text-left">{highlightText(about.btn_text, search)}</td>
                
                                  {/* DESCRIPTION */}
                                  <td className="px-4 py-3 ">
                                    <button
                                      onClick={() => {
                                        setSelectedAddress(about.description);
                                        setIsModalOpen(true);
                                      }}
                                      className={`p-2 text-xs font-medium rounded transition cursor-pointer ${hasMatch(about.description, search)
                                        ? 'bg-blue-200 text-blue-800'
                                        : 'bg-gray-600 hover:bg-gray-500 text-white'
                                        }`}
                                    >
                                      <Eye size={14} />
                                    </button>
                                  </td>
        
                
                                  {/* STATUS */}
                                  {/* 
                                  <td className="px-4 py-3">
                
                                    <StatusToggle
                                      active={about.status}
                                      onToggle={() => toggleStatus(admin._id, admin.status)}
                                    />
                                  </td> */}
                
                
                                  {/* ACTION */}
                                  <td className="px-4 py-3">
                                    <div className="flex gap-2 justify-center">
                                      <div onClick={() => router.push(`/add-about-us-three?id=${about._id}`)} className="p-2 bg-gray-600 text-white rounded">
                                        <Pencil size={14} />
                                      </div>
                
                                      <button onClick={() => handleDelete(about._id)}
                                        className="p-2 bg-gray-600 text-white rounded"
                                      >
                                        <Trash2 size={14} />
                                      </button>
                                    </div>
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
          {Math.min(endIndex, paginatedAboutUsSectionThree.length)}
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
                Description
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

        {isImageModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            {/* Modal Box */}
            <div className="relative bg-white rounded-lg shadow-lg p-4">

              {/* Close Button */}
              <button
                onClick={() => setIsImageModalOpen(false)}
                className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white px-2 py-1 rounded text-sm"
              >
                ✕
              </button>

              {/* Image */}
              <Image
                src={selectedImage}
                width={400}
                height={400}
                alt="Preview"
                unoptimized
                className="rounded-lg object-contain"
              />

            </div>
          </div>
        )}
    </div>
  );
}

AboutUsSectionThree.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}