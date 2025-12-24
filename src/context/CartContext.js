import { createContext, useState, useContext } from 'react';

// Create Context
const CartContext = createContext();

// Custom Hook to use Cart Context
export function useCart() {
    return useContext(CartContext);
}

// Cart Provider Component
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    // Add item to cart
    const addToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);
        
        if (existingItem) {
            // If item exists, increase quantity
            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            // If new item, add with quantity 1
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }
    };

    // Remove item from cart
    const removeFromCart = (productId) => {
        setCartItems(cartItems.filter(item => item.id !== productId));
    };

    // Update quantity
    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems(cartItems.map(item =>
            item.id === productId ? { ...item, quantity } : item
        ));
    };

    // Clear entire cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Get total price
    const getCartTotal = () => {
        return cartItems.reduce((total, item) => 
            total + (item.price * item.quantity), 0
        ).toFixed(2);
    };

    // Get total items count
    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}