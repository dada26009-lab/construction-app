import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find(i => i.id === action.item.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.item.id ? { ...i, qty: i.qty + (action.item.qty || 1) } : i
          )
        };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: action.item.qty || 1 }] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(i => i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i)
      };
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, (init) => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : init;
    } catch { return init; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const total     = state.items.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = state.items.reduce((s, i) => s + i.qty, 0);

  const addItem    = (item)       => dispatch({ type: 'ADD', item });
  const removeItem = (id)         => dispatch({ type: 'REMOVE', id });
  const updateQty  = (id, qty)    => dispatch({ type: 'UPDATE_QTY', id, qty });
  const clearCart  = ()           => dispatch({ type: 'CLEAR' });

  return (
    <CartContext.Provider value={{ items: state.items, total, itemCount, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
