import Layout from '../../components/layout';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import {useRouter} from 'next/router';
import { Search, ChevronLeft, ChevronRight, ChevronsUpDown, Trash2, Eye } from 'lucide-react';



export default function ManageCart() {
    const [cart, setCart] = useState([]);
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
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);

    // ================= FETCH DATA =================

    const router = useRouter();
    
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
            const res = await api.get(`/backend/cart`);
            setCart(res.data.data);
            console.log("Cart Data:", res.data.data);   
        } catch (error) {
            console.log("Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // ================= GROUP CUSTOMER DATA =================

    const groupedCustomers = Object.values(
        cart.reduce((acc, item) => {

            const customer = item.customer_id;

            if (!customer?._id) return acc;

            if (!acc[customer._id]) {

                acc[customer._id] = {
                    customer,
                    products: [],
                };
            }

            acc[customer._id].products.push({
                _id: item._id,
                product: item.product_id,
                quantity: item.quantity,
            });

            return acc;

        }, {})
    );

    // ================= SEARCH =================

const filteredCart = groupedCustomers.filter((item) => {

    const customer = item.customer;

    const searchText = search.toLowerCase();

    return (
        customer.name?.toLowerCase().includes(searchText) ||
        customer.email?.toLowerCase().includes(searchText) ||
        customer.city?.toLowerCase().includes(searchText) ||
        customer.state?.toLowerCase().includes(searchText) ||
        customer.address?.toLowerCase().includes(searchText) ||
        String(customer.mobile_no)?.includes(search)
    );
});


    // ================= SORTING =================

    const sortedCart = [...filteredCart].sort((a, b) => {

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

    const totalPages = Math.ceil(sortedCart.length / pageSize);

    const startIndex = (currentPage - 1) * pageSize;

    const endIndex = startIndex + pageSize;

    const paginatedCart = sortedCart.slice(startIndex, endIndex);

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
                <h1 className="text-white text-lg font-bold">Manage Cart</h1>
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

                    <th onClick={() => handleSort("customer.name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Name<SortIcon field="name" /></th>

                    <th onClick={() => handleSort("customer.email")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Email<SortIcon field="email" /></th>

                    <th onClick={() => handleSort("customer.mobile_no")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Mobile<SortIcon field="mobile" /></th>

                    <th onClick={() => handleSort("customer.city")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">City<SortIcon field="city" /></th>

                    <th onClick={() => handleSort("customer.state")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">State<SortIcon field="city" /></th>

                    <th onClick={() => handleSort("customer.address")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Address<SortIcon field="address" /></th>

                    <th className="px-4 py-3 text-white whitespace-nowrap text-left">Products</th>

                    {/* <th className="px-4 py-3 text-white whitespace-nowrap text-left">Product Image</th>

                    <th onClick={() => handleSort("product_id.name")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Product Name<SortIcon field="product_name" /></th>

                    <th onClick={() => handleSort("product_id.price")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Price<SortIcon field="price" /></th>

                    <th onClick={() => handleSort("product_id.discount")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Offer<SortIcon field="offer" /></th>

                    <th onClick={() => handleSort("quantity")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Quantity<SortIcon field="quantity" /></th>

                    <th onClick={() => handleSort("product_id.color")} className="px-4 py-3 text-white cursor-pointer whitespace-nowrap text-left">Color<SortIcon field="color" /></th> */}


                    {/* <th onClick={() => handleSort("status")} className="px-4 py-3 text-white cursor-pointer">Status<SortIcon field="status" /></th> */}

                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                    <tr>
                        <td colSpan={12} className="text-center py-10">
                        Loading...
                        </td>
                    </tr>
                    ) : paginatedCart.length === 0 ? (
                    <tr>
                        <td colSpan={12} className="text-center py-10">
                        No Data Found
                        </td>
                    </tr>
                    ) : (
                    paginatedCart.map((item, index) => {
                        const customer = item.customer;
                        return (
                        <tr key={customer._id} className={`border-b border-gray-100 ${index % 2 !== 0 ? "bg-gray-100" : ""}`}>

                        <td className="px-4 py-3 text-left">{startIndex + index + 1}</td>

                        {/* NAME */}
                        <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(customer.name, search)}</td>

                        {/* EMAIL */}
                        <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(customer.email, search)}</td>

                        {/* MOBILE */}
                        <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(customer.mobile_no, search)}</td>

                        {/* CITY */}
                        <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(customer.city, search)}</td>

                        {/* STATE */}
                        <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(customer.state, search)}</td>

                        {/* ADDRESS */}

                        <td className="px-4 py-3 ">
                            <button
                            onClick={() => {
                                setSelectedAddress(customer.address);
                                setIsModalOpen(true);
                            }}
                            className={`p-2 text-xs font-medium rounded transition cursor-pointer ${hasMatch(customer.address, search)
                                ? 'bg-blue-200 text-blue-800'
                                : 'bg-gray-600 hover:bg-gray-500 text-white'
                                }`}
                            >
                            <Eye size={14} />
                            </button>
                        </td>

                        {/* PRODUCT LIST */}

                        <td className="px-4 py-3">
                            <button
                            onClick={() => {
                                setSelectedProducts(item.products);
                                setIsProductModalOpen(true);
                            }}
                            className='p-2 text-xs font-medium rounded transition cursor-pointer bg-gray-600 hover:bg-gray-500 text-white'
                            >
                            View
                            </button>
                        </td>


                        {/* IMAGE */}

                        {/* <td className="px-4 py-3 flex justify-start">
                            <div
                            className="w-15 h-15 rounded-full overflow-hidden cursor-pointer"
                            onClick={() => {
                                setSelectedImage(
                                `http://localhost:8000/images/${cart.product_id?.image}`
                                );
                                setIsImageModalOpen(true);
                            }}>
                            <Image
                                src={`http://localhost:8000/images/${cart.product_id?.image}`}
                                width={40}
                                height={40}
                                alt="Profile"
                                unoptimized
                                className="w-full h-full object-cover"
                            />
                            </div>
                        </td> */}

                        {/* NAME */}
                        {/* <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(cart.product_id?.name, search)}</td> */}

                        {/* PRICE */}
                        {/* <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(cart.product_id?.price, search)}</td> */}
                        
                        {/* OFFER */}
                        {/* <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(cart.product_id?.discount, search)}%</td> */}

                        {/* QUANTITY */}
                        {/* <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(cart.quantity, search)}</td> */}

                        {/* COLOR */}
                        {/* <td className="px-4 py-3 whitespace-nowrap text-left">{highlightText(cart.product_id?.color, search)}</td> */}



                        {/* STATUS */}
                        {/* 
                        <td className="px-4 py-3">

                            <StatusToggle
                            active={admin.status}
                            onToggle={() => toggleStatus(admin._id, admin.status)}
                            />
                        </td> */}

                        </tr>
                        )
                    })
                    )}
                </tbody>
                </table>
            </div>
                
            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">

                <p className="text-sm text-gray-500">
                Showing {startIndex + 1} to{" "}
                {Math.min(endIndex, sortedCart.length)}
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

            {isProductModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto">

                    {/* Modal Box */}
                    <div className="bg-white rounded-lg shadow-lg w-[90%] max-h-[70%] max-w-3xl p-5 relative overflow-y-auto">

                    {/* Title */}
                    <h2 className="text-lg font-semibold mb-3 text-gray-800">
                        Customer Products
                    </h2>

                     {selectedProducts.map((item) => (

                    <div key={item._id} className="border rounded-lg p-3 my-2 flex gap-4 items-center">

                    <Image
                        src={`http://localhost:8000/images/${item.product?.image}`}
                        width={70}
                        height={70}
                        alt="Product"
                        unoptimized
                        className="rounded object-cover"
                    />

                    <div>
                        <h3 className="font-medium">{item.product?.name}</h3>

                        <p className="text-sm text-gray-600">Price: ₹{item.product?.price}</p>

                        <p className="text-sm text-gray-600">Discount: {item.product?.discount}%</p>

                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>

                        <p className="text-sm text-gray-600">Color: {item.product?.color}</p>
                    </div>

                    </div>
                ))}

                    {/* Footer Button */}
                    <div className="mt-4 text-right">
                        <button
                        onClick={() => setIsProductModalOpen(false)}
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

ManageCart.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}