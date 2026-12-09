import { createContext, useState, useEffect, useContext } from 'react';

const OrderContext = createContext();

export function OrderProvider({ children }) {
    const [customerName, setCustomerName] = useState('');

    const [orders, setOrders] = useState(() => {
        const saved = sessionStorage.getItem('bens_kitchen_orders')
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        sessionStorage.setItem('bens_kitchen_orders', JSON.stringify(orders));
    }, [orders]);

    function placeOrder(menuItem) {
        const newOrder = {
         id: orders.length + 1,
         customer: customerName.trim() || 'Guest',
         item: menuItem.name,
         price: menuItem.price,
         status: 'Received', 
        };

        setOrders([ ...orders, newOrder]);
    }

    function updateOrderStatus(orderId, nextStatus){
        const updatedOrders = orders.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus} : order
    );
    setOrders(updatedOrders);
    
    }

    function clearOrders() {
        setOrders([]);
        sessionStorage.removeItem('bens_kitchen_orders');
    }
    
    function cancelOrder(orderId) {
        setOrders((orders) => orders.filter((order) => order.id !== orderId));
    }

    return(
        <OrderContext.Provider
        value={{
            customerName,
            setCustomerName,
            orders,
            placeOrder,
            updateOrderStatus,
            clearOrders,
            cancelOrder,
        }}
        >
            {children}
        </OrderContext.Provider>
    );
}
     // This hook belongs with its context provider, so exempt it from the component-only export rule.
     // eslint-disable-next-line react-refresh/only-export-components
     export function useOrders() {
     return useContext(OrderContext);
   }
