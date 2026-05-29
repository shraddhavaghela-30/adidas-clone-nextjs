import { useEffect, useState } from "react";
import Layout from "../../components/layout";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import api from "../../utils/api";

import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";


// ================= STATUS TOGGLE =================

// function StatusToggle({ active, onToggle }) {
//   return (
//     <button
//       onClick={onToggle}
//       className={`relative inline-flex items-center w-14 h-7 rounded-full transition-colors
//       ${active ? "bg-green-500" : "bg-red-500"}`}
//     >
//       <span
//         className={`absolute left-1 w-5 h-5 bg-white rounded-full transition-transform
//         ${active ? "translate-x-7" : "translate-x-0"}`}
//       />
//     </button>
//   );
// }


// ================= MAIN COMPONENT =================

export default function ManageAdmin() {
  const router = useRouter();
  const [admins, setAdmins] = useState([]);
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
    fetchAdmins();
  }, []);
  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/backend/admin`);
      setAdmins(res.data.data);
      console.log(res.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };


  // ================= SEARCH =================

  const filteredAdmins = admins.filter((admin) => {

    const searchText = search.toLowerCase();

    return (
      admin.name?.toLowerCase().includes(searchText) ||
      admin.email?.toLowerCase().includes(searchText) ||
      admin.city?.toLowerCase().includes(searchText) ||
      admin.state?.toLowerCase().includes(searchText) ||
      admin.address?.toLowerCase().includes(searchText) ||
      String(admin.mobile_no)?.includes(search)
    );
  });


  // ================= SORTING =================

  const sortedAdmins = [...filteredAdmins].sort((a, b) => {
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

  const totalPages = Math.ceil(sortedAdmins.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedAdmins = sortedAdmins.slice(startIndex, endIndex);


  // ================= STATUS TOGGLE =================

  // const toggleStatus = async (id, currentstatus) => {
  //   try {
  //     const res = await api.put(`/backend/admin/${id}`, { status: currentstatus });
  //   } catch (error) {
  //     console.log("Update Error:", error);
  //   }
  //   const updatedAdmins = admins.map((admin) => {
  //     if (admin._id === id) {
  //       return {
  //         ...admin,
  //         status: !admin.status,
  //       };
  //     }
  //     return admin;
  //   });
  //   setAdmins(updatedAdmins);
  // };

  // ================= DELETE =================

  const handleDelete = async (id) => {

    const confirmDelete = confirm(
      "Are you sure you want to delete this admin?"
    );

    if (!confirmDelete) return;

    try {

      const res = await api.delete(`/backend/admin/${id}`);

      fetchAdmins();
      console.log("Delete Data:", res.data);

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


  // ================= UI =================

  return (
    <div className="p-4 sm:p-6 mt-15 md:ml-[210px]">

      {/* HEADER */}

      <div className="flex items-center justify-between bg-blue-500 rounded-lg px-4 py-3 mb-4">

        <h1 className="text-white text-lg font-bold">
          Manage Admin
        </h1>

        <Link
          href="/add-admin"
          className="flex items-center gap-1.5 bg-white hover:bg-gray-200 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors"
        >
          ADD ADMIN
        </Link>
      </div>


      {/* SEARCH */}

      <div className="flex justify-between mb-3">

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="border border-gray-300 rounded px-2 py-1 text-sm bg-white"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>


        <div className="relative w-48 sm:w-64">

          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search something..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full text-sm pl-9 pr-9 py-2 border border-gray-300 rounded-lg bg-white outline-none"
          />
        </div>
      </div>


      {/* TABLE */}

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-x-auto">

        <table className="w-full min-w-[700px] text-sm">

          <thead>
            <tr className="border-b border-gray-200 bg-gray-600">
              <th className="px-4 py-3 text-white">Sr. No.</th>

              <th className="px-4 py-3 text-white">Profile</th>

              <th onClick={() => handleSort("name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Name<SortIcon field="name" /></th>

              <th onClick={() => handleSort("email")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Email<SortIcon field="email" /></th>

              <th onClick={() => handleSort("mobile_no")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Mobile<SortIcon field="mobile_no" /></th>

              <th onClick={() => handleSort("city")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">City<SortIcon field="city" /></th>

              <th onClick={() => handleSort("state")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">State<SortIcon field="state" /></th>

              <th onClick={() => handleSort("address")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Address<SortIcon field="address" /></th>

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
            ) : paginatedAdmins.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-10">
                  No Data Found
                </td>
              </tr>
            ) : (
              paginatedAdmins.map((admin, index) => (

                <tr key={admin._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>

                  <td className="px-4 py-3">{startIndex + index + 1}</td>

                  {/* IMAGE */}

                  <td className="px-4 py-3 whitespace-nowrap text-left">
                    <div
                      className="w-15 h-15 rounded-full overflow-hidden cursor-pointer"
                      onClick={() => {
                        setSelectedImage(
                          `http://localhost:8000/images/${admin.file}`
                        );
                        setIsImageModalOpen(true);
                      }}>
                      <img
                        src={`http://localhost:8000/images/${admin.file}`}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>

                  {/* NAME */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(admin.name, search)}</td>

                  {/* EMAIL */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(admin.email, search)}</td>

                  {/* MOBILE */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(admin.mobile_no, search)}</td>

                  {/* CITY */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(admin.city, search)}</td>

                  {/* STATE */}
                  <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(admin.state, search)}</td>

                  {/* ADDRESS */}

                  <td className="px-4 py-3 whitespace-nowrap">
                    <button
                      onClick={() => {
                        setSelectedAddress(admin.address);
                        setIsModalOpen(true);
                      }}
                      className={`p-2 text-xs font-medium rounded transition cursor-pointer ${hasMatch(admin.address, search)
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
                      active={admin.status}
                      onToggle={() => toggleStatus(admin._id, admin.status)}
                    />
                  </td> */}


                  {/* ACTION */}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <div onClick={() => router.push(`/add-admin?id=${admin._id}`)} className="p-2 bg-gray-600 text-white rounded">
                        <Pencil size={14} />
                      </div>

                      <button onClick={() => handleDelete(admin._id)}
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
                width={200}
                height={200}
                unoptimized
                alt="Preview"
                className="rounded-lg object-contain w-96 h-96  "
              />

            </div>
          </div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

            {/* Modal Box */}
            <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-5 relative">

              {/* Title */}
              <h2 className="text-lg font-semibold mb-3 text-gray-800">
                Address Details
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


      {/* PAGINATION */}

      <div className="flex justify-between items-center mt-4">

        <p className="text-sm text-gray-500">
          Showing {startIndex + 1} to{" "}
          {Math.min(endIndex, sortedAdmins.length)}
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


// ================= LAYOUT =================

ManageAdmin.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};