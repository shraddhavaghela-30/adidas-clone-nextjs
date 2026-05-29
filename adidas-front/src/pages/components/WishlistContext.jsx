import { createContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export const WishlistContext = createContext();

export const WishlistProvider = ({children}) => {
    const router = useRouter();
    const [wishlistItems, setWishlistItems] = useState([]);
    const [userId, setUserId] = useState("");

    useEffect(() => {
        if(typeof window !== "undefined"){
            const id = localStorage.getItem("customer_id");
            if(id){
                setUserId(id);
            }
        }
    },[])

    useEffect(() => {
        if(userId){
            getWishlistItems(userId);
        }
    }, [userId]);

    const getWishlistItems = async (userId) => {
        try{
            const response = await axios.get(`http://localhost:8000/backend/wishlist/customer/${userId}`, 
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            // console.log(response.data.data);
            setWishlistItems(response.data.data.wishlistItems);
        }catch(error){
            console.log("Error fetching wishlist items:", error.response);
        }
    }

    const addToWishlist = async (product) => {
        if(!userId){
            alert("Please login to add items to wishlist");
            router.push("/account-login");
        }
        try{
            const response = await axios.post(`http://localhost:8000/backend/wishlist`, {
                "customer_id": userId,
                "product_id": product._id,
                "file": product.image,
                "product_name": product.name,
                "price": product.price,
                "offer": product.discount,
                "color": product.color,
                "entry_by": userId
            },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
            );
            // console.log(response.data.data);
            setWishlistItems(response.data.data);
            getWishlistItems(userId);
            alert("Product added to wishlist successfully");
        }catch(error){
            console.error("Error adding to wishlist:", error.response.data);
        }
    }

    const deleteWishlistItem = async (product_id) => {
        if(!userId){
            alert("Please login to delete items from wishlist");
            router.push("/account-login");
        }
        const confirmDelete = confirm(
            "Are you sure you want to remove this item from your wishlist?"
        );

        if (!confirmDelete) return;
        try{
            const response = await axios.delete(`http://localhost:8000/backend/wishlist/${product_id}`, 
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            // setWishlistItems(response.data.data);
            getWishlistItems(userId);
        }catch(error){
            console.error("Error deleting cart item:", error);
        }
    }

    const clearWishlist = async (userId) => {
        try{
            const response = await axios.delete(`http://localhost:8000/backend/wishlist/customer/${userId}`);
            // setWishlistItems(response.data.data);
            getWishlistItems(userId);
        }catch(error){
            console.error("Error clearing cart:", error);
        }
    }

    return(
        <WishlistContext.Provider value={{ wishlistItems,setWishlistItems, getWishlistItems, addToWishlist, deleteWishlistItem, clearWishlist}}>
            {children}
        </WishlistContext.Provider>
    )
}