import { useState, useEffect } from 'react';
import Layout from '../../components/layout';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from "next/router";
import api from '../../utils/api';
import { Search, ChevronLeft, ChevronRight, ChevronsUpDown, Pencil, Trash2, Eye } from 'lucide-react';
import Select2Dropdown from '../../components/Select2Dropdown';



export default function ManageProducts() {

  const router = useRouter();

  const [products, setProducts] = useState([]);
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
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);


    useEffect(() => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        router.push("/login");
        return;
      }
      getData();
      getCategories();
    }, []);
    const getData = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/backend/product`);
        setProducts(res.data.data);
        console.log(res.data.data);
      } catch (error) {
        console.log("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    const getCategories = async () => {
      try{
        const res = await api.get('/backend/category')

        const formattedCategories = res.data.data.map((cat) => ({
          value: cat._id,
          label: cat.category_name
        }))

        setCategories(formattedCategories)
      }catch(error){
        console.log("Category Fetch Error", error?.response?.data?.message || error?.message)
      }
    }
  
    const handleDelete = async (id) => {

      const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
      );

      if (!confirmDelete) return;

      try {

        const res =await api.delete(`/backend/product/${id}`);

        // setProducts(products.filter((product) => product._id !== id));
        getData();
        console.log("Delete Data:", res.data);

      } catch (error) {

        alert("Delete Failed");
      }
    };

    // ================= STATUS TOGGLE =================

  // const toggleStatus = async (id, currentstatus) => {

  // const updatedStatus = currentstatus === 1 ? 0 : 1;

  // try {

  //   const res = await api.put(`/backend/product/${id}`, { status: updatedStatus });

  //   console.log("Data:", res.data);

  //   const updatedProducts = products.map((product) => {

  //     if (product._id === id) {
  //       return {
  //         ...product,
  //         status: updatedStatus,
  //       };
  //     }

  //     return product;
  //   });

  //   setProducts(updatedProducts);

  // } catch (error) {
  //   console.log("Update Error:", error);
  // }
  // };

  const toggleStatus = async (id, currentstatus) => {

  const updatedStatus = !currentstatus;

  try {

    const res = await api.put(
      `/backend/product/${id}`,
      {
        status: updatedStatus,
      }
    );

    console.log("Data:", res.data);

    const updatedProducts = products.map((product) => {

      if (product._id === id) {
        return {
          ...product,
          status: updatedStatus,
        };
      }

      return product;
    });

    setProducts(updatedProducts);

  } catch (error) {

    console.log("Update Error:", error?.response?.data?.message || error.message);

  }
};

    // ================= SEARCH =================

  const filteredProducts = products.filter((product) => {

    const searchText = search.toLowerCase();

    const matchSearch = 
      product.name?.toLowerCase().includes(searchText) ||
      product.category_id?.category_name?.toLowerCase().includes(searchText) ||
      String(product.price)?.includes(search) ||
      product.color?.toLowerCase().includes(searchText) ||
      String(product.discount)?.includes(search) ||
      product.description?.some((desc) => desc?.toLowerCase().includes(searchText))

    // const matchesCategory = !selectedCategory || product.category_id?._id === selectedCategory
    const matchesCategory = !selectedCategory || selectedCategory.length === 0 || selectedCategory.includes(product.category_id?._id)

    return matchSearch && matchesCategory
  });

    // ================= SORTING =================

  const sortedProducts = [...filteredProducts].sort((a, b) => {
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

  const totalPages = Math.ceil(sortedProducts.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedProducts = sortedProducts.slice(startIndex, endIndex);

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
    if (!query || !text) return false;

     if (Array.isArray(text)) {
      return text.some((item) =>
        String(item)
          .toLowerCase()
          .includes(query.toLowerCase())
      );
    }
    return text.toLowerCase().includes(query.toLowerCase());
  };


  return (
    <div className="p-4 sm:p-6 mt-15 md:ml-[210px]">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-lg px-4 py-3 mb-4">
        <h1 className="text-white text-lg font-bold">Manage Products</h1>
        <Link href="/add-products" className="flex items-center gap-1.5 bg-white hover:bg-gray-200 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors">
          ADD PRODUCT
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
        <div className="flex gap-3 items-center">

          <div className="w-64">
            <Select2Dropdown
              options={categories}
              placeholder="Select Category"
              value={selectedCategory || []}
              onChange={setSelectedCategory}
              multiple={true}
            />
          </div>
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
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[700px] text-sm">
        
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-600">
                      <th className="px-4 py-3 text-white whitespace-nowrap text-left">Sr. No.</th>
        
                      <th onClick={() => handleSort("category_id.category_name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Category<SortIcon field="category" /></th>
        
                      <th onClick={() => handleSort("name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Name<SortIcon field="name" /></th>

                       <th className="px-4 py-3 text-white whitespace-nowrap text-left">Product Image</th>
        
                      <th onClick={() => handleSort("price")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Price<SortIcon field="price" /></th>

                      <th onClick={() => handleSort("color")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Color<SortIcon field="color" /></th>
        
                      <th onClick={() => handleSort("discount")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Discount<SortIcon field="discount" /></th>
        
                      <th onClick={() => handleSort("description")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Description<SortIcon field="description" /></th>
        
                      <th onClick={() => handleSort("status")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Status<SortIcon field="status" /></th>
        
                      <th className="px-4 py-3 text-white whitespace-nowrap text-left">Action</th>
        
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={8} className="text-center py-10">
                          Loading...
                        </td>
                      </tr>
                    ) : paginatedProducts.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-10">
                          No Data Found
                        </td>
                      </tr>
                    ) : (
                      paginatedProducts.map((product, index) => (
        
                        <tr key={product._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>
        
                          <td className="px-4 py-3">{startIndex + index + 1}</td>

                          {/* CATEGORY_NAME */}
                          <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(product.category_id?.category_name, search)}</td>

                          {/* NAME */}
                          <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(product.name, search)}</td>
        
                          {/* PRODUCT IMAGE */}
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div
                              className="w-15 h-15 rounded-full overflow-hidden cursor-pointer"
                              onClick={() => {
                                setSelectedImage(
                                  `http://localhost:8000/images/${product.image}`
                                );
                                setIsImageModalOpen(true);
                              }}>
                              <Image
                                src={`http://localhost:8000/images/${product.image}`}
                                width={40}
                                height={40}
                                alt="Profile"
                                unoptimized
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </td>  
        
                          {/* PRICE */}
                          <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(product.price, search)}</td>

                          {/* COLOR */}
                          <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(product.color, search)}</td>
        
                          {/* DISCOUNT */}
                          <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(product.discount, search)}</td>
        
                          {/* DESCRIPTION */}
                          <td className="px-4 py-3 whitespace-nowrap">
                            <button
                              onClick={() => {
                                setSelectedAddress(product.description);
                                setIsModalOpen(true);
                              }}
                              className={`p-2 text-xs font-medium rounded transition cursor-pointer ${hasMatch(product.description, search)
                                ? 'bg-blue-200 text-blue-800'
                                : 'bg-gray-600 hover:bg-gray-500 text-white'
                                }`}
                            >
                              <Eye size={14} />
                            </button>
                          </td>
        
                          {/* STATUS */}
                          <td className="px-4 py-3 text-center">
                            <button
                              onClick={() =>
                                toggleStatus(product._id, product.status)
                              }
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                                product.status ? "bg-green-500" : "bg-red-500"
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                                  product.status ? "translate-x-6" : "translate-x-1"
                                }`}
                              />
                            </button>
                          </td>
        
        
                          {/* ACTION */}
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <div onClick={() => router.push(`/add-products?id=${product._id}`)} className="p-2 bg-gray-600 text-white rounded">
                                <Pencil size={14} />
                              </div>
        
                              <button onClick={() => handleDelete(product._id)}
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
      
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          {/* Modal Box */}
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-5 relative">

            {/* Title */}
            <h2 className="text-lg font-semibold mb-3 text-gray-800">
              Product Description
            </h2>

            {/* Address Content */}
            {selectedAddress?.map((desc, index) => (
              <p key={index} className="text-sm text-gray-600 leading-relaxed">
                • {highlightText(desc, search)}
              </p>
            ))}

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
                      width={200}
                      height={200}
                      unoptimized
                      alt="Preview"
                      className="rounded-lg object-contain w-96 h-96  "
                    />
      
                  </div>
                </div>
              )}

      {/* PAGINATION */}

      <div className="flex justify-between items-center mt-4">

        <p className="text-sm text-gray-500">
          Showing {startIndex + 1} to{" "}
          {Math.min(endIndex, paginatedProducts.length)}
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

ManageProducts.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}