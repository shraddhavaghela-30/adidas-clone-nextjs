    import { createContext, useContext, useEffect, useState } from "react";
    import { useRouter } from "next/router";
    import axios from "axios";

    export const CartContext = createContext();

    export const CartProvider = ({children}) => {
        const router = useRouter();
        const [cartItems, setCartItems] = useState([]);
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
                getCartItems(userId);
            }
        }, [userId]);

        const getCartItems = async (userId) => {
            try{
                const response = await axios.get(`http://localhost:8000/backend/cart/customer/${userId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );
                setCartItems(response.data.data.cartItems);
                // console.log("cart items:",response.data);
            }catch(error){
                console.log("Error fetching cart items:", error.response.data.message);
            }
        }

        const addToCart = async (product) => {

            if(!userId){
            alert("Please login to add items to cart");
            router.push('/account-login');
            }
            try{
                const response = await axios.post(`http://localhost:8000/backend/cart`, {
                    "customer_id": userId,
                    "product_id": product._id,
                    "image": product.image,
                    "product_name": product.name || product.product_name,
                    "price": product.price,
                    "offer": product.discount,
                    "quantity": 1,
                    "color": product.color,
                    "entry_by": userId
                },{
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                getCartItems(userId);
                // setCartItems(response.data.data);
                alert("Product added to cart successfully");
                
                // console.log("add to cart:",response.data.data);
            }catch(error){
                console.error("Error adding to cart:", error.response.data);
            }
        }

        const updateCartItem = async (product_id, quantity) => {
            if(!userId){
            alert("Please login to add items to cart");
            router.push('/account-login');
            }
            try{
                const response = await axios.put(`http://localhost:8000/backend/cart/${product_id}`, {"quantity": quantity,
                 "update_by": userId},{
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                // setCartItems(response.data.data);
                // console.log("update cart:", response.data);
                getCartItems(userId);
            }catch(error){
                console.error("Error updating cart item:", error.response);
            }
        }

        const deleteCartItem = async (product_id) => {
            if(!userId){
            alert("Please login to add items to cart");
            router.push('/account-login');
            }
             const confirmDelete = confirm(
            "Are you sure you want to remove this item from your cart?"
        );

        if (!confirmDelete) return;
            try{
                const response = await axios.delete(`http://localhost:8000/backend/cart/${product_id}`,{
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                // setCartItems(response.data.data);

                getCartItems(userId);
            }catch(error){
                console.log("Error deleting cart item:", error.response);
            }
        }

        const clearCart = async () => {
            try{
                const response = await axios.delete(`http://localhost:8000/backend/cart/customer/${userId}`);
                // setCartItems(response.data.data);
                getCartItems(userId);
            }catch(error){
                console.error("Error clearing cart:", error);
            }
        }

        return(
            <CartContext.Provider value={{ cartItems, setCartItems, getCartItems, addToCart, updateCartItem, deleteCartItem, clearCart}}>
                {children}
            </CartContext.Provider>
        )
    }

