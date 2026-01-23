import { createContext, useContext, useState, useEffect } from 'react';
import { doc, runTransaction } from "firebase/firestore";
import { db } from "../firebase/firebase";
import Swal from "sweetalert2";
const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

const getCollectionName = (item) => {
  return item.isOffer ? "offers" : "products";
};

export const CartProvider = ({ children }) => {
  const STOCK_RESTORED_KEY = "stockRestored";
  const ONE_HOUR = 3 * 60 * 1000;
  const [cartItems, setCartItems] = useState(() => {
    
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);
useEffect(() => {
  if (cartItems.length === 0) {
    localStorage.removeItem("reservedAt");
    localStorage.removeItem(STOCK_RESTORED_KEY);
    return;
  }

  let reservedAt = localStorage.getItem("reservedAt");
  let stockRestored = localStorage.getItem(STOCK_RESTORED_KEY);

  if (!reservedAt) {
    localStorage.setItem("reservedAt", Date.now());
    return;
  }

  if (stockRestored) return; // ⛔ امنع التكرار

  if (Date.now() - reservedAt > ONE_HOUR) {
    const restoreStock = async () => {
      localStorage.setItem(STOCK_RESTORED_KEY, "true"); // اقفل الباب

      await Promise.all(
        cartItems.map((item) => {
          const productRef = doc(
            db,
            getCollectionName(item),
            item.id
          );

          return runTransaction(db, async (transaction) => {
            const snap = await transaction.get(productRef);
            if (!snap.exists()) return;

            transaction.update(productRef, {
              quantity: snap.data().quantity + item.quantity
            });
          });
        })
      );

      setCartItems([]);
      localStorage.removeItem("reservedAt");
      Swal.fire({
        icon: "info",
        title: "انتهى وقت الحجز وتمت إعادة المنتجات للستوك",
        confirmButtonColor: "#fbbf24",
      });
    };

    restoreStock();
  }
}, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

 const removeFromCart = async (id) => {
  const item = cartItems.find(i => i.id === id);
  if (!item) return;

  const productRef = doc(db, getCollectionName(item), id);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(productRef);
    if (!snap.exists()) return;

    const currentQuantity = snap.data().quantity;

    transaction.update(productRef, {
      quantity: currentQuantity + item.quantity, // ⬅ رجّع الكمية
    });
  });

  setCartItems(prev => prev.filter(i => i.id !== id));
};

 const updateQuantity = async (id, newQty) => {
  const item = cartItems.find(i => i.id === id);
  if (!item || newQty < 1) return;

  const diff = newQty - item.quantity; 
  // +1 => عايز يزيد
  // -1 => عايز يقل

  const productRef = doc(db, getCollectionName(item), id);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(productRef);
    if (!snap.exists()) return;

    const stock = snap.data().quantity;

    if (diff > 0 && stock < diff) {
      throw new Error("Not enough stock");
    }

    transaction.update(productRef, {
      quantity: stock - diff,
    });
  });

  setCartItems(prev =>
    prev.map(i =>
      i.id === id ? { ...i, quantity: newQty } : i
    )
  );
};


  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
        getCartItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

