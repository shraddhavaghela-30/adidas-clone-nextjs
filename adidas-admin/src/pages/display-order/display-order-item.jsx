  import { useState, useEffect } from 'react';
  import Layout from '../../../components/layout';
  import Image from 'next/image';
  import Link from 'next/link';
  import { useRouter } from 'next/router';
  import api from '../../../utils/api';
  import { Search, ChevronLeft, ChevronRight, ChevronsUpDown, Pencil, Trash2, Eye } from 'lucide-react';



  export default function DisplayOrderItem() {
    const router = useRouter();
    const {master_id} = router.query;
    const [orderItems, setOrderItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [sortField, setSortField] = useState("");
    const [sortDirection, setSortDirection] = useState("asc");
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          router.push("/login");
          return;
        }
        if(master_id){

          getData(master_id);
        }
      }, [master_id]);
    
      const getData = async (master_id) => {
        try {
          setLoading(true);
          const res = await api.get(`/backend/trn/master/${master_id}`);
          setOrderItems(res.data.data);
          console.log(res.data.data);
          console.log(master_id)
        } catch (error) {
          console.log("Fetch Error:", error.response.data);
        } finally {
          setLoading(false);
        }
      };
    

      //SEARCH 

    const filteredOrderItems = orderItems.filter((orderItem) => {

      const searchText = search.toLowerCase();

      return (
        orderItem.product_id?.name?.toLowerCase().includes(searchText) ||
        String(orderItem.price)?.includes(searchText) ||
        String(orderItem.quantity)?.includes(searchText)
      );
    });


    //SORTING 

    const sortedOrderItems = [...filteredOrderItems].sort((a, b) => {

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
    // PAGINATION 

    const totalPages = Math.ceil(sortedOrderItems.length / pageSize);

    const startIndex = (currentPage - 1) * pageSize;

    const endIndex = startIndex + pageSize;

    const paginatedOrderItems = sortedOrderItems.slice(startIndex, endIndex);

      // SEARCH HIGHLIGHT 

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


    // PAGE NUMBERS 

    const getPageNumbers = () => {

      let pages = [];

      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    };


    // SORT ICON 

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
          <h1 className="text-white text-lg font-bold">Order Items</h1>
          <Link href="/display-order" className="flex items-center gap-1.5 bg-white hover:bg-gray-200 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors">
            BACK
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
          
                        <th className="px-4 py-3 text-white">Profile</th>
          
                        <th onClick={() => handleSort("product_id.name")} className="px-4 py-3 text-white cursor-pointer text-left whitespace-nowrap">Name<SortIcon field="name" /></th>
          
                        <th onClick={() => handleSort("price")} className="px-4 py-3 text-white cursor-pointer text-left whitespace-nowrap">Price<SortIcon field="price" /></th>
          
                        <th onClick={() => handleSort("quantity")} className="px-4 py-3 text-white cursor-pointer text-left whitespace-nowrap">Quantity<SortIcon field="quantity" /></th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan={8} className="text-center py-10">
                            Loading...
                          </td>
                        </tr>
                      ) : paginatedOrderItems.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="text-center py-10">
                            No Data Found
                          </td>
                        </tr>
                      ) : (
                        paginatedOrderItems.map((orderItem, index) => (
          
                          <tr key={orderItem._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>
          
                            <td className="px-4 py-3 text-center">{startIndex + index + 1}</td> 
          
                            {/* IMAGE */}
          
                            <td className="px-4 py-3 flex justify-center">
                              <div
                                className="w-15 h-15 rounded-full overflow-hidden cursor-pointer"
                                onClick={() => {
                                  setSelectedImage(
                                    `http://localhost:8000/images/${orderItem.product_id?.image}`
                                  );
                                  setIsImageModalOpen(true);
                                }}>
                                <Image
                                  src={`http://localhost:8000/images/${orderItem.product_id?.image}`}
                                  width={40}
                                  height={40}
                                  alt="Profile"
                                  unoptimized
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </td> 

                            {/* NAME */}
                            <td className="px-4 py-3 text-left whitespace-nowrap">{highlightText(orderItem.product_id?.name, search)}</td>
          
                            {/* PRICE */}
                            <td className="px-4 py-3 text-left whitespace-nowrap">{highlightText(orderItem.price, search)}</td>
          
                            {/* QUANTITY */}
                            <td className="px-4 py-3 text-left whitespace-nowrap">{highlightText(orderItem.quantity, search)}</td>

          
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
            {Math.min(endIndex, sortedOrderItems.length)}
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

  DisplayOrderItem.getLayout = function getLayout(page) {
    return (
      <Layout>
        {page}
      </Layout>
    );
  }