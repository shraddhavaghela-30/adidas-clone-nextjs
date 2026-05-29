import { useEffect, useState } from 'react';
import Layout from '../../components/layout';
import Link from 'next/link';
import api from '../../utils/api';
import { useRouter } from 'next/router';
import { Search, ChevronLeft, ChevronRight, ChevronsUpDown, Pencil, Trash2, Eye } from 'lucide-react';

export default function ManageCart() {

  const [category, setCategory] = useState([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/login");
      return;
    }
    getData();
  }, []);

  const getData = async() => {
    try{
      setLoading(true);
      const res = await api.get(`/backend/category`);
      setCategory(res.data.data);
      console.log("Category Data:", res.data.data); 
    } catch(error) {
      console.log("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

    // ================= DELETE =================

  const handleDelete = async (id) => {

    const confirmDelete = confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {

      const data = await api.delete(`/backend/category/${id}`);

      getData();
      console.log("Delete Data:", data.data);

    } catch(error) {

      alert("Delete Failed");
    }
  };

  // ================= STATUS TOGGLE =================

  const toggleStatus = async (id, currentstatus) => {

  const updatedStatus = currentstatus === 1 ? 0 : 1;

  try {

    const res = await api.put(`/backend/category/${id}`, { status: updatedStatus });

    console.log("Data:", res.data);

    const updatedCategory = category.map((cat) => {

      if (cat._id === id) {
        return {
          ...cat,
          status: updatedStatus,
        };
      }

      return cat;
    });

    setCategory(updatedCategory);

  } catch (error) {
    console.log("Update Error:", error);
  }
};



    // ================= SEARCH =================

  const filteredCategory = category.filter((cat) => {

    const searchText = search.toLowerCase();

    return (
      cat.category_name?.toLowerCase().includes(searchText) 
    );
  });

    // ================= SORTING =================

 const sortedCategory = [...filteredCategory].sort((a, b) => {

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

  const totalPages = Math.ceil(sortedCategory.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedCategory = sortedCategory.slice(startIndex, endIndex);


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


  return (
    <div className="p-4 sm:p-6 mt-15 md:ml-[210px]">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-lg px-4 py-3 mb-4">
        <h1 className="text-white text-lg font-bold">Manage Category</h1>
        <Link href="/add-category" className="flex items-center gap-1.5 bg-white hover:bg-gray-200 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors">
          ADD CATEGORY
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
                      <th className="px-4 py-3 text-white">Sr. No.</th>
                      <th onClick={() => handleSort("category_name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap">Name<SortIcon field="name" /></th>
                      <th onClick={() => handleSort("status")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap">Status<SortIcon field="status" /></th>
                      <th className="px-4 py-3 text-white whitespace-nowrap">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={8} className="text-center py-10">
                          Loading...
                        </td>
                      </tr>
                    ) : paginatedCategory.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-10">
                          No Data Found
                        </td>
                      </tr>
                    ) : (
                      paginatedCategory.map((category, index) => (
        
                        <tr key={category._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>
        
                          <td className="px-4 py-3 text-center">{startIndex + index + 1}</td>

                          {/* NAME */}
                          <td className="px-4 py-3 text-center">{highlightText(category.category_name, search)}</td>
      
        
                          {/* STATUS */}
                          
                          <td className="px-4 py-3 text-center">
                            <button
                              onClick={() =>
                                toggleStatus(category._id, category.status)
                              }
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                                category.status ? "bg-green-500" : "bg-red-500"
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                                  category.status ? "translate-x-6" : "translate-x-1"
                                }`}
                              />
                            </button>
                          </td>
        
                          {/* ACTION */}
                          <td className="px-4 py-3 text-center">
                            <div className="flex gap-2 justify-center">
                              <div onClick={() => router.push(`/add-category?id=${category._id}`)} className="p-2 bg-gray-600 text-white rounded">
                                <Pencil size={14} />
                              </div>
        
                              <button onClick={() => handleDelete(category._id)}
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

      {/* PAGINATION */}

      <div className="flex justify-between items-center mt-4">

        <p className="text-sm text-gray-500">
          Showing {startIndex + 1} to{" "}
          {Math.min(endIndex, sortedCategory.length)}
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
    </div>
  );
}

ManageCart.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}