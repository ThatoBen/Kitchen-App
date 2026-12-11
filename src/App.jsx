import { useState } from 'react';
import { OrderProvider, useOrders } from './OrderContext.jsx';
import './App.css';

const MENU = [
  {id: 1 , name: 'Vetkoek and Mince', price: 25},
  {id: 2 , name: 'Large Chips and Russian', price: 50},
  {id: 3 , name: 'Burger and Chips', price: 70},
  {id: 4 , name: 'Skhambane (Chips, lettuce, Vienna, Egg)', price: 35},
  {id: 5 , name: 'Skhambane (Chips, lettuce, Tomato, Red Onion, Russian, Egg)', price: 45},
  {id: 6 , name: 'Skhambane (Chips, lettuce, Tomato, Red Onion, Beef Petty, Egg)', price: 60},
];

function KitchenBoard() {
  const {
    customerName,
    setCustomerName,
    orders,
    placeOrder,
    updateOrderStatus,
    clearOrders,
  } = useOrders();

  const [searchTerm, setSearchTerm] = useState('');
  const filteredOrders = orders.filter((order) =>
    order.customer.toLowerCase().includes(searchTerm.toLowerCase()),
  );

const readyOrders = orders.filter((order) => order.status === 'Ready for Collection');
const collectedOrders = orders.filter((order) => order.status === 'Collected');
const totalRevenue = orders
   .filter((order) => order.status === 'Ready for Collection' || order.status === 'Collected')  
   .reduce((total, order) => total + order.price, 0);
  return (
    <div className='app-container'>
      <header className= "app-header">
      <h1>{import.meta.env.VITE_KITCHEN_NAME || "Ben's Kitchen"}</h1>
      <p>{import.meta.env.VITE_KITCHEN_TAGLINE || "Fresh Kasi Favourites Order & Kitchen Tracker"}</p>
      </header>
       
         {readyOrders.length > 0 && (
        <div className="collection-banner">
          <h3>Ready for Collection!</h3>
          {readyOrders.map((order) => (
            <p key={order.id}>
              Order #{order.id} for <strong>{order.customer}</strong> ({order.item}) is ready for collection!
            </p>
          ))} 
        </div>
      )}

      <div className="board-grid">
      <section className="panel">
       <h2>Menu</h2>

      <div className="customer-box">
        <label htmlFor="customer-name">Customer Name</label>
          <input 
          id="customer-name"
          type="text"
          placeholder= "e.g Sbu"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          style={{ padding: '6px'}}
          />    
       </div>


      <ul className="menu-list">
        {MENU.map((menuItem) => (
          <li key={menuItem.id} className="menu-card">
            <div className='menu-info'>
            <span className= 'menu-name'>{menuItem.name}</span> 
            <span className= 'menu-price'>R{menuItem.price.toFixed(2)}</span>
            </div>
            <button
              type="button"
               className= 'btn-order'
               onClick={() => placeOrder(menuItem)}
               >
              Add to order
              </button>
          </li>
        ))}
       </ul>
      </section>

      <section className= 'panel'>
       <h2>Orders</h2>
       <input 
       type = "text"
       placeholder="Search by customer name"
       value={searchTerm}
       onChange={(e) => setSearchTerm(e.target.value)}
       aria-label="Search orders by customer name"
       />
       {orders.length > 0 && (
         <button type="button" className="btn-cancel" onClick={clearOrders}>
           Clear Orders
         </button>
       )}
       {orders.length === 0 ? (
         <p className= 'empty-state'>No orders yet.Selet items from the menu.</p>
       ) : (
         <ul className='order-list'>
           {filteredOrders.map((order) => (
             <li 
             key={order.id}
               className={`order-card ${order.status === 'Ready for Collection' ? 'ready' : ''}`}
               >
                <div className= 'order-top'>
                  <span className= 'order-customer'>
                     #{order.id} • {order.customer}
                    </span>
                  <span
                  className={`badge ${
                    order.status === 'Received'
                      ? 'badge-received'
                          : order.status === 'Accepted'
                          ? 'badge-accepted'
                          : order.status === 'Preparing'
                          ? 'badge-preparing'
                          : order.status === 'Ready for Collection'
                          ? 'badge-ready'
                          : 'badge-collected'
                  }`}
                  >
                   {order.status}
                   </span>
                   </div>
                   <div className='order-item'>
                    {order.item}-<strong>R{order.price.toFixed(2)}</strong>
                    </div>

                    {order.status === 'Received' && (
                    
                 <button
                   type="button" className='btn-accept'
                   onClick={() => updateOrderStatus(order.id, 'Accepted')}
                 >
                   Accept Order
                 </button>
               
               )}

               {order.status === 'Accepted' && (
                <button
                type='button'
                className='btn-prepare'
                onClick={() => updateOrderStatus(order.id, 'Preparing')}
                >
                  Start Preparing
                  </button>
               )}

               {order.status === 'Preparing' && (
                 <button
                  type="button"
                  className='btn-ready'
                  onClick={() => updateOrderStatus(order.id, 'Ready for Collection')}
                  >
                   Mark Ready for Collection
                 </button>
               )}

               {order.status === 'Ready for Collection' && (
                <button
                type='button'
                className='btn-collected'
                onClick={() => updateOrderStatus(order.id, 'Collected')}
                >
                  Mark as Collected 
                </button>
               )}
             </li>
           ))}
         </ul>
       )}

       <h2>Ready for Collection</h2>
       {readyOrders.length === 0 ? (
         <p>No orders ready for collection.</p>
       ) : (
        <>
         <ul>
           {readyOrders.map((order) => (
             <li key={order.id}>
               {order.customer} - {order.item} - R{order.price.toFixed(2)}
             </li>
           ))}
         </ul>
         <p className="total-revenue">
           Total Revenue: R{totalRevenue.toFixed(2)}
           </p>
        </>
       )}

       <h2>Collected Orders ({collectedOrders.length})</h2>
       {collectedOrders.length === 0 ? (
        <p>No orders collected yet.</p>
      ):(
        <ul>
          {collectedOrders.map((order) => (
            <li key={order.id}>
              #{order.id} - {order.customer} - {order.item} - R{order.price.toFixed(2)}
            </li>
          ))}
        </ul>
      )}
       </section>
    </div>
     </div>
  );
  
}

  function App(){
    return (
      <OrderProvider>
        <KitchenBoard />
      </OrderProvider>
    )
  }
export default App;