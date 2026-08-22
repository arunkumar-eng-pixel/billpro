import { useMemo, useState } from "react";
import "./App.css";

/* =========================================================
   SAMPLE DATA
========================================================= */

const initialProducts = [
  { id: 1, name: "A4 Paper", price: 280, gst: 18, stock: 45 },
  { id: 2, name: "Ball Pen", price: 12, gst: 18, stock: 120 },
  { id: 3, name: "Notebook", price: 65, gst: 12, stock: 80 },
  { id: 4, name: "USB Cable", price: 150, gst: 18, stock: 35 },
  { id: 5, name: "Keyboard", price: 650, gst: 18, stock: 20 },
  { id: 6, name: "Mouse", price: 450, gst: 18, stock: 25 },
  { id: 7, name: "Printer Ink", price: 850, gst: 18, stock: 15 },
  { id: 8, name: "File Folder", price: 35, gst: 12, stock: 100 },
];

const initialCustomers = [
  {
    id: 1,
    name: "Ravi Kumar",
    phone: "9876543210",
    email: "ravi@gmail.com",
    address: "Coimbatore",
    purchases: 12450,
    credit: 500,
  },
  {
    id: 2,
    name: "Suresh",
    phone: "9876543211",
    email: "suresh@gmail.com",
    address: "Tirupur",
    purchases: 8200,
    credit: 0,
  },
  {
    id: 3,
    name: "Anitha",
    phone: "9876543212",
    email: "anitha@gmail.com",
    address: "Erode",
    purchases: 5600,
    credit: 250,
  },
  {
    id: 4,
    name: "Arun",
    phone: "9876543213",
    email: "arun@gmail.com",
    address: "Coimbatore",
    purchases: 9100,
    credit: 0,
  },
];

const initialSuppliers = [
  {
    id: 1,
    name: "ABC Traders",
    company: "ABC Office Supplies",
    phone: "9876500011",
    email: "abc@gmail.com",
    address: "Coimbatore",
    purchases: 45000,
  },
  {
    id: 2,
    name: "Tech World",
    company: "Tech World Electronics",
    phone: "9876500022",
    email: "tech@gmail.com",
    address: "Chennai",
    purchases: 28500,
  },
];

const initialPurchases = [
  {
    id: 1,
    supplier: "ABC Traders",
    product: "A4 Paper",
    quantity: 20,
    price: 250,
    total: 5000,
    date: "22 Aug 2026",
  },
  {
    id: 2,
    supplier: "Tech World",
    product: "Keyboard",
    quantity: 10,
    price: 550,
    total: 5500,
    date: "21 Aug 2026",
  },
];

const initialExpenses = [
  {
    id: 1,
    category: "Rent",
    amount: 12000,
    description: "Shop rent",
    payment: "Bank Transfer",
    date: "01 Aug 2026",
  },
  {
    id: 2,
    category: "Electricity",
    amount: 2500,
    description: "Electricity bill",
    payment: "UPI",
    date: "05 Aug 2026",
  },
  {
    id: 3,
    category: "Internet",
    amount: 1000,
    description: "Internet bill",
    payment: "UPI",
    date: "10 Aug 2026",
  },
];



/* =========================================================
   MAIN APP
========================================================= */

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [products, setProducts] = useState(initialProducts);
  const [customers, setCustomers] = useState(initialCustomers);
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [purchases, setPurchases] = useState(initialPurchases);
  const [expenses, setExpenses] = useState(initialExpenses);
const [settings, setSettings] = useState(() => {
  const savedSettings = localStorage.getItem(
    "billpro-settings"
  );

  return savedSettings
    ? JSON.parse(savedSettings)
    : {
        businessName: "BillPro",
        ownerName: "Admin",
        phone: "",
        email: "",
        address: "",
        currency: "INR",
        gstEnabled: true,
        gstNumber: "",
        invoicePrefix: "INV-",
      };
});
  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Billing", icon: "🧾" },
    { name: "Products", icon: "📦" },
    { name: "Customers", icon: "👥" },
    { name: "Suppliers", icon: "🏢" },
    { name: "Purchases", icon: "🛒" },
    { name: "Expenses", icon: "💳" },
    { name: "Inventory", icon: "📋" },
    { name: "Reports", icon: "📈" },
    { name: "Settings", icon: "⚙️" },
  ];

  function navigate(page) {
    setActivePage(page);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">B</div>

          <div>
            <h2>{settings.businessName}</h2>
            <span>Billing System</span>
          </div>
        </div>

        <nav className="navigation">
          <p className="menu-title">MAIN MENU</p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="footer-button">
            ❓ <span>Help & Support</span>
          </button>

          <button className="footer-button">
            🚪 <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Manage your business easily</p>
          </div>

          <div className="topbar-right">
            <button className="notification-button">🔔</button>

            <div className="user-profile">
              <div className="avatar">
  {settings.ownerName
    ? settings.ownerName.charAt(0).toUpperCase()
    : "A"}
</div>

              <div>
                <strong>{settings.ownerName}</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <Dashboard
            products={products}
            customers={customers}
            expenses={expenses}
            navigate={navigate}
          />
        )}

        {activePage === "Billing" && (
          <Billing
            products={products}
            setProducts={setProducts}
            customers={customers}
          />
        )}

        {activePage === "Products" && (
          <Products
            products={products}
            setProducts={setProducts}
          />
        )}

        {activePage === "Customers" && (
          <Customers
            customers={customers}
            setCustomers={setCustomers}
          />
        )}

        {activePage === "Suppliers" && (
          <Suppliers
            suppliers={suppliers}
            setSuppliers={setSuppliers}
          />
        )}

        {activePage === "Purchases" && (
          <Purchases
            purchases={purchases}
            setPurchases={setPurchases}
            products={products}
            setProducts={setProducts}
            suppliers={suppliers}
          />
        )}

        {activePage === "Expenses" && (
          <Expenses
            expenses={expenses}
            setExpenses={setExpenses}
          />
        )}

        {activePage === "Inventory" && (
          <Inventory products={products} />
        )}

        {activePage === "Reports" && (
          <Reports
            products={products}
            customers={customers}
            purchases={purchases}
            expenses={expenses}
          />
        )}

     {activePage === "Settings" && (
  <Settings
    settings={settings}
    setSettings={setSettings}
  />
)}
      </main>
    </div>
  );
}

/* =========================================================
   DASHBOARD
========================================================= */

function Dashboard({
  products,
  customers,
  expenses,
  navigate,
}) {
  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStock = products.filter(
    (product) => product.stock <= 20
  ).length;

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div className="page-content">
      <div className="stats-grid">
        <StatCard
          icon="💰"
          title="Today's Sales"
          value="₹45,850"
          change="+12.5%"
        />

        <StatCard
          icon="🛒"
          title="Today's Purchase"
          value="₹20,500"
          change="+8.2%"
        />

        <StatCard
          icon="👥"
          title="Total Customers"
          value={customers.length}
          change="+18"
        />

        <StatCard
          icon="⚠️"
          title="Low Stock"
          value={lowStock}
          change="Attention"
          warning
        />
      </div>

      <section className="section">
        <div className="section-header">
          <h2>Quick Actions</h2>
        </div>

        <div className="quick-actions">
          <ActionCard
            icon="🧾"
            title="New Bill"
            description="Create a new invoice"
            onClick={() => navigate("Billing")}
          />

          <ActionCard
            icon="📦"
            title="Add Product"
            description="Manage products"
            onClick={() => navigate("Products")}
          />

          <ActionCard
            icon="👤"
            title="Add Customer"
            description="Create new customer"
            onClick={() => navigate("Customers")}
          />

          <ActionCard
            icon="💳"
            title="Add Expense"
            description="Record business expense"
            onClick={() => navigate("Expenses")}
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Business Overview</h2>
        </div>

        <div className="stats-grid">
          <StatCard
            icon="📦"
            title="Total Stock"
            value={totalStock}
            change="Units"
          />

          <StatCard
            icon="💳"
            title="Total Expenses"
            value={`₹${totalExpenses.toLocaleString()}`}
            change="This month"
          />

          <StatCard
            icon="📈"
            title="Total Sales"
            value="₹45,850"
            change="Today"
          />

          <StatCard
            icon="💵"
            title="Estimated Profit"
            value="₹25,350"
            change="Today"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Recent Sales</h2>

          <button
            className="view-button"
            onClick={() => navigate("Reports")}
          >
            View Reports
          </button>
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <Sale
                invoice="INV-0001"
                customer="Ravi Kumar"
                date="22 Aug 2026"
                amount="₹2,450"
                status="Paid"
              />

              <Sale
                invoice="INV-0002"
                customer="Suresh"
                date="22 Aug 2026"
                amount="₹5,800"
                status="Paid"
              />

              <Sale
                invoice="INV-0003"
                customer="Anitha"
                date="21 Aug 2026"
                amount="₹1,250"
                status="Pending"
              />

              <Sale
                invoice="INV-0004"
                customer="Arun"
                date="21 Aug 2026"
                amount="₹3,600"
                status="Paid"
              />
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   BILLING
========================================================= */

function Billing({
  products,
  setProducts,
  customers,
}) {
  const [search, setSearch] = useState("");
  const [customer, setCustomer] = useState("Walk-in Customer");
  const [payment, setPayment] = useState("Cash");
  const [discount, setDiscount] = useState(0);
  const [cart, setCart] = useState([]);

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addToCart(product) {
    if (product.stock <= 0) {
      alert("This product is out of stock.");
      return;
    }

    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        if (existing.quantity >= product.stock) {
          alert("Maximum available stock reached.");
          return currentCart;
        }

        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  }

  function increaseQuantity(id) {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id !== id) return item;

        if (item.quantity >= item.stock) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      })
    );
  }

  function decreaseQuantity(id) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  }

  const subtotal = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );
  }, [cart]);

  const gst = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total +
        (item.price *
          item.quantity *
          item.gst) /
          100,
      0
    );
  }, [cart]);

  const discountAmount = Math.min(
    Number(discount) || 0,
    subtotal + gst
  );

  const grandTotal =
    subtotal + gst - discountAmount;

  function clearBill() {
    setCart([]);
    setCustomer("Walk-in Customer");
    setPayment("Cash");
    setDiscount(0);
  }

  function createInvoice() {
    if (cart.length === 0) {
      alert("Please add at least one product.");
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        const soldItem = cart.find(
          (item) => item.id === product.id
        );

        if (!soldItem) return product;

        return {
          ...product,
          stock:
            product.stock - soldItem.quantity,
        };
      })
    );

    const invoiceNumber =
      "INV-" +
      String(
        Math.floor(Math.random() * 9000) + 1000
      );

    alert(
      `Invoice ${invoiceNumber} created successfully!\n\n` +
        `Customer: ${customer}\n` +
        `Payment: ${payment}\n` +
        `Total: ₹${grandTotal.toFixed(2)}`
    );

    window.print();

    setCart([]);
    setDiscount(0);
  }

  return (
    <div className="billing-page">
      <div className="billing-layout">
        <section className="products-panel">
          <div className="billing-panel-header">
            <div>
              <h2>Products</h2>
              <p>Select products to add to invoice</p>
            </div>

            <span className="product-count">
              {products.length} Products
            </span>
          </div>

          <div className="product-search">
            <span>🔎</span>

            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <button
                className="product-card"
                key={product.id}
                onClick={() => addToCart(product)}
              >
                <div className="product-card-icon">
                  📦
                </div>

                <div className="product-card-info">
                  <strong>{product.name}</strong>

                  <span>
                    Stock: {product.stock}
                  </span>

                  <b>₹{product.price}</b>
                </div>

                <small>
                  GST {product.gst}%
                </small>
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-products">
              No products found
            </div>
          )}
        </section>

        <section className="invoice-panel">
          <div className="invoice-header">
            <div>
              <h2>New Invoice</h2>
              <p>INV-AUTO</p>
            </div>

            <button
              className="clear-button"
              onClick={clearBill}
            >
              Clear
            </button>
          </div>

          <div className="form-group">
            <label>Customer</label>

            <select
              value={customer}
              onChange={(e) =>
                setCustomer(e.target.value)
              }
            >
              <option value="Walk-in Customer">
  Walk-in Customer
</option>

{customers.map((item) => (
  <option key={item.id} value={item.name}>
    {item.name}
  </option>
))}
            </select>
          </div>

          <div className="cart-section">
            <div className="cart-title">
              <strong>Items</strong>

              <span>
                {cart.reduce(
                  (total, item) =>
                    total + item.quantity,
                  0
                )}{" "}
                items
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>🛒</div>

                <strong>
                  No products added
                </strong>

                <span>
                  Select a product from the left
                </span>
              </div>
            ) : (
              <div className="cart-list">
                {cart.map((item) => (
                  <div
                    className="cart-item"
                    key={item.id}
                  >
                    <div className="cart-item-name">
                      <strong>{item.name}</strong>

                      <span>
                        ₹{item.price} ×{" "}
                        {item.quantity}
                      </span>
                    </div>

                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>
                    </div>

                    <strong className="item-total">
                      ₹
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </strong>

                    <button
                      className="remove-item"
                      onClick={() =>
                        removeItem(item.id)
                      }
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bill-summary">
            <div>
              <span>Subtotal</span>
              <strong>
                ₹{subtotal.toFixed(2)}
              </strong>
            </div>

            <div>
              <span>GST</span>
              <strong>
                ₹{gst.toFixed(2)}
              </strong>
            </div>

            <div className="discount-row">
              <span>Discount</span>

              <input
                type="number"
                min="0"
                value={discount}
                onChange={(e) =>
                  setDiscount(e.target.value)
                }
              />
            </div>

            <div className="grand-total">
              <span>Grand Total</span>

              <strong>
                ₹{grandTotal.toFixed(2)}
              </strong>
            </div>
          </div>

          <div className="form-group">
            <label>Payment Method</label>

            <select
              value={payment}
              onChange={(e) =>
                setPayment(e.target.value)
              }
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Credit</option>
              <option>Bank Transfer</option>
            </select>
          </div>

          <button
            className="create-invoice-button"
            onClick={createInvoice}
          >
            🧾 Create Invoice & Print
          </button>
        </section>
      </div>
    </div>
  );
}

/* =========================================================
   PRODUCTS
========================================================= */

function Products({
  products,
  setProducts,
}) {
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [gst, setGst] = useState("18");
  const [stock, setStock] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addProduct(e) {
    e.preventDefault();

    if (!name || !price || !stock) {
      alert("Please fill all product details.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      gst: Number(gst),
      stock: Number(stock),
    };

    setProducts((current) => [
      ...current,
      newProduct,
    ]);

    setName("");
    setPrice("");
    setGst("18");
    setStock("");
    setShowForm(false);
  }

  function deleteProduct(id) {
    if (!window.confirm("Delete this product?")) {
      return;
    }

    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  }

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Products</h2>
            <p>Manage your products and stock</p>
          </div>

          <button
            className="view-button"
            onClick={() =>
              setShowForm(!showForm)
            }
          >
            + Add Product
          </button>
        </div>

        {showForm && (
          <form
            className="table-card"
            onSubmit={addProduct}
            style={{
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h3>Add New Product</h3>

            <div className="form-group">
              <label>Product Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Product name"
              />
            </div>

            <div className="form-group">
              <label>Price</label>

              <input
                type="number"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
                placeholder="Price"
              />
            </div>

            <div className="form-group">
              <label>GST %</label>

              <select
                value={gst}
                onChange={(e) =>
                  setGst(e.target.value)
                }
              >
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="28">28%</option>
              </select>
            </div>

            <div className="form-group">
              <label>Stock</label>

              <input
                type="number"
                value={stock}
                onChange={(e) =>
                  setStock(e.target.value)
                }
                placeholder="Stock quantity"
              />
            </div>

            <button
              type="submit"
              className="create-invoice-button"
            >
              Add Product
            </button>
          </form>
        )}

        <div className="product-search">
          <span>🔎</span>

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>GST</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <strong>{product.name}</strong>
                  </td>

                  <td>₹{product.price}</td>

                  <td>{product.gst}%</td>

                  <td>{product.stock}</td>

                  <td>
                    <span
                      className={`status ${
                        product.stock <= 20
                          ? "pending"
                          : "paid"
                      }`}
                    >
                      {product.stock <= 20
                        ? "Low Stock"
                        : "In Stock"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="remove-item"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   CUSTOMERS
========================================================= */

function Customers({
  customers,
  setCustomers,
}) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      customer.phone.includes(search)
  );

  function addCustomer(e) {
    e.preventDefault();

    if (!name || !phone) {
      alert("Name and phone are required.");
      return;
    }

    setCustomers((current) => [
      ...current,
      {
        id: Date.now(),
        name,
        phone,
        email,
        address,
        purchases: 0,
        credit: 0,
      },
    ]);

    setName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setShowForm(false);
  }

  function deleteCustomer(id) {
    if (!window.confirm("Delete this customer?")) {
      return;
    }

    setCustomers((current) =>
      current.filter(
        (customer) => customer.id !== id
      )
    );
  }

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Customers</h2>
            <p>Manage your customers</p>
          </div>

          <button
            className="view-button"
            onClick={() =>
              setShowForm(!showForm)
            }
          >
            + Add Customer
          </button>
        </div>

        {showForm && (
          <form
            className="table-card"
            onSubmit={addCustomer}
            style={{
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h3>Add Customer</h3>

            <div className="form-group">
              <label>Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Customer name"
              />
            </div>

            <div className="form-group">
              <label>Phone</label>

              <input
                type="text"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                placeholder="Phone number"
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Email"
              />
            </div>

            <div className="form-group">
              <label>Address</label>

              <input
                type="text"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                placeholder="Address"
              />
            </div>

            <button
              type="submit"
              className="create-invoice-button"
            >
              Add Customer
            </button>
          </form>
        )}

        <div className="product-search">
          <span>🔎</span>

          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Purchases</th>
                <th>Credit</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <strong>{customer.name}</strong>
                  </td>

                  <td>{customer.phone}</td>

                  <td>{customer.email || "-"}</td>

                  <td>
                    ₹
                    {customer.purchases.toLocaleString()}
                  </td>

                  <td>
                    ₹{customer.credit.toLocaleString()}
                  </td>

                  <td>
                    <button
                      className="remove-item"
                      onClick={() =>
                        deleteCustomer(customer.id)
                      }
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   SUPPLIERS
========================================================= */

function Suppliers({
  suppliers,
  setSuppliers,
}) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      supplier.company
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  function addSupplier(e) {
    e.preventDefault();

    if (!name || !company || !phone) {
      alert("Please fill required fields.");
      return;
    }

    setSuppliers((current) => [
      ...current,
      {
        id: Date.now(),
        name,
        company,
        phone,
        email,
        address,
        purchases: 0,
      },
    ]);

    setName("");
    setCompany("");
    setPhone("");
    setEmail("");
    setAddress("");
    setShowForm(false);
  }

  function deleteSupplier(id) {
    if (!window.confirm("Delete this supplier?")) {
      return;
    }

    setSuppliers((current) =>
      current.filter(
        (supplier) => supplier.id !== id
      )
    );
  }

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Suppliers</h2>
            <p>Manage your suppliers</p>
          </div>

          <button
            className="view-button"
            onClick={() =>
              setShowForm(!showForm)
            }
          >
            + Add Supplier
          </button>
        </div>

        {showForm && (
          <form
            className="table-card"
            onSubmit={addSupplier}
            style={{
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h3>Add Supplier</h3>

            <div className="form-group">
              <label>Contact Name</label>

              <input
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Contact name"
              />
            </div>

            <div className="form-group">
              <label>Company</label>

              <input
                value={company}
                onChange={(e) =>
                  setCompany(e.target.value)
                }
                placeholder="Company name"
              />
            </div>

            <div className="form-group">
              <label>Phone</label>

              <input
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                placeholder="Phone number"
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Email"
              />
            </div>

            <div className="form-group">
              <label>Address</label>

              <input
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                placeholder="Address"
              />
            </div>

            <button
              type="submit"
              className="create-invoice-button"
            >
              Add Supplier
            </button>
          </form>
        )}

        <div className="product-search">
          <span>🔎</span>

          <input
            placeholder="Search supplier..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Contact</th>
                <th>Company</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Purchases</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSuppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td>
                    <strong>{supplier.name}</strong>
                  </td>

                  <td>{supplier.company}</td>

                  <td>{supplier.phone}</td>

                  <td>{supplier.email || "-"}</td>

                  <td>
                    ₹
                    {supplier.purchases.toLocaleString()}
                  </td>

                  <td>
                    <button
                      className="remove-item"
                      onClick={() =>
                        deleteSupplier(supplier.id)
                      }
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   PURCHASES
========================================================= */

function Purchases({
  purchases,
  setPurchases,
  products,
  setProducts,
  suppliers,
}) {
  const [supplier, setSupplier] = useState(
    suppliers[0]?.name || ""
  );

  const [productId, setProductId] = useState(
    products[0]?.id || ""
  );

  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  function addPurchase(e) {
    e.preventDefault();

    const selectedProduct = products.find(
      (product) =>
        product.id === Number(productId)
    );

    if (
      !supplier ||
      !selectedProduct ||
      !quantity ||
      !price
    ) {
      alert("Please fill all purchase details.");
      return;
    }

    const qty = Number(quantity);
    const purchasePrice = Number(price);

    setPurchases((current) => [
      ...current,
      {
        id: Date.now(),
        supplier,
        product: selectedProduct.name,
        quantity: qty,
        price: purchasePrice,
        total: qty * purchasePrice,
        date: "22 Aug 2026",
      },
    ]);

    setProducts((current) =>
      current.map((product) =>
        product.id === selectedProduct.id
          ? {
              ...product,
              stock: product.stock + qty,
            }
          : product
      )
    );

    alert(
      `${qty} ${selectedProduct.name} added to inventory.`
    );

    setQuantity("");
    setPrice("");
  }

  const totalPurchases = purchases.reduce(
    (total, purchase) =>
      total + Number(purchase.total),
    0
  );

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Purchases</h2>
            <p>Manage supplier purchases</p>
          </div>

          <strong>
            Total: ₹
            {totalPurchases.toLocaleString()}
          </strong>
        </div>

        <form
          className="table-card"
          onSubmit={addPurchase}
          style={{
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h3>New Purchase</h3>

          <div className="form-group">
            <label>Supplier</label>

            <select
              value={supplier}
              onChange={(e) =>
                setSupplier(e.target.value)
              }
            >
              {suppliers.map((item) => (
                <option
                  key={item.id}
                  value={item.name}
                >
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Product</label>

            <select
              value={productId}
              onChange={(e) =>
                setProductId(e.target.value)
              }
            >
              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                >
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantity</label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
              placeholder="Quantity"
            />
          </div>

          <div className="form-group">
            <label>Purchase Price</label>

            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
              placeholder="Price per unit"
            />
          </div>

          <button
            type="submit"
            className="create-invoice-button"
          >
            🛒 Add Purchase
          </button>
        </form>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id}>
                  <td>{purchase.supplier}</td>

                  <td>
                    <strong>
                      {purchase.product}
                    </strong>
                  </td>

                  <td>{purchase.quantity}</td>

                  <td>₹{purchase.price}</td>

                  <td>
                    <strong>
                      ₹{purchase.total}
                    </strong>
                  </td>

                  <td>{purchase.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   EXPENSES
========================================================= */

function Expenses({
  expenses,
  setExpenses,
}) {
  const [category, setCategory] = useState("Rent");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [payment, setPayment] = useState("Cash");

  const totalExpenses = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  function addExpense(e) {
    e.preventDefault();

    if (!amount) {
      alert("Enter expense amount.");
      return;
    }

    setExpenses((current) => [
      ...current,
      {
        id: Date.now(),
        category,
        amount: Number(amount),
        description,
        payment,
        date: "22 Aug 2026",
      },
    ]);

    setAmount("");
    setDescription("");

    alert("Expense added successfully.");
  }

  function deleteExpense(id) {
    setExpenses((current) =>
      current.filter(
        (expense) => expense.id !== id
      )
    );
  }

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Expenses</h2>
            <p>Track your business expenses</p>
          </div>

          <strong>
            Total: ₹
            {totalExpenses.toLocaleString()}
          </strong>
        </div>

        <form
          className="table-card"
          onSubmit={addExpense}
          style={{
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h3>Add Expense</h3>

          <div className="form-group">
            <label>Category</label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option>Rent</option>
              <option>Electricity</option>
              <option>Salary</option>
              <option>Transport</option>
              <option>Internet</option>
              <option>Maintenance</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Amount</label>

            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value)
              }
              placeholder="Expense amount"
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <input
              type="text"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Description"
            />
          </div>

          <div className="form-group">
            <label>Payment Method</label>

            <select
              value={payment}
              onChange={(e) =>
                setPayment(e.target.value)
              }
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Bank Transfer</option>
            </select>
          </div>

          <button
            type="submit"
            className="create-invoice-button"
          >
            💳 Add Expense
          </button>
        </form>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>
                    <strong>
                      {expense.category}
                    </strong>
                  </td>

                  <td>
                    {expense.description || "-"}
                  </td>

                  <td>
                    <strong>
                      ₹{expense.amount}
                    </strong>
                  </td>

                  <td>{expense.payment}</td>

                  <td>{expense.date}</td>

                  <td>
                    <button
                      className="remove-item"
                      onClick={() =>
                        deleteExpense(expense.id)
                      }
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   INVENTORY
========================================================= */

function Inventory({ products }) {
  const totalStockValue = products.reduce(
    (total, product) =>
      total +
      product.price * product.stock,
    0
  );

  const lowStockProducts = products.filter(
    (product) => product.stock <= 20
  );

  return (
    <div className="page-content">
      <div className="stats-grid">
        <StatCard
          icon="📦"
          title="Total Products"
          value={products.length}
          change="Products"
        />

        <StatCard
          icon="📋"
          title="Total Stock"
          value={products.reduce(
            (total, product) =>
              total + product.stock,
            0
          )}
          change="Units"
        />

        <StatCard
          icon="💰"
          title="Stock Value"
          value={`₹${totalStockValue.toLocaleString()}`}
          change="Current value"
        />

        <StatCard
          icon="⚠️"
          title="Low Stock"
          value={lowStockProducts.length}
          change="Attention"
          warning
        />
      </div>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Inventory</h2>
            <p>Monitor your current stock</p>
          </div>
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Stock Value</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <strong>{product.name}</strong>
                  </td>

                  <td>₹{product.price}</td>

                  <td>{product.stock}</td>

                  <td>
                    ₹
                    {(
                      product.price *
                      product.stock
                    ).toLocaleString()}
                  </td>

                  <td>
                    <span
                      className={`status ${
                        product.stock <= 20
                          ? "pending"
                          : "paid"
                      }`}
                    >
                      {product.stock <= 20
                        ? "Low Stock"
                        : "Available"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {lowStockProducts.length > 0 && (
          <div
            className="table-card"
            style={{
              padding: "20px",
              marginTop: "20px",
            }}
          >
            <h3>⚠️ Low Stock Products</h3>

            {lowStockProducts.map((product) => (
              <p key={product.id}>
                <strong>{product.name}</strong> —{" "}
                only {product.stock} units remaining
              </p>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* =========================================================
   REPORTS
========================================================= */

function Reports({
  products,
  customers,
  purchases,
  expenses,
}) {
  const totalPurchases = purchases.reduce(
    (total, purchase) =>
      total + Number(purchase.total),
    0
  );

  const totalExpenses = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  const totalSales = 45850;

  const estimatedProfit =
    totalSales -
    totalPurchases -
    totalExpenses;

  const stockValue = products.reduce(
    (total, product) =>
      total +
      product.price * product.stock,
    0
  );

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Business Reports</h2>
            <p>
              Overview of your business performance
            </p>
          </div>

          <button
            className="view-button"
            onClick={() => window.print()}
          >
            🖨️ Print Report
          </button>
        </div>

        <div className="stats-grid">
          <StatCard
            icon="💰"
            title="Total Sales"
            value={`₹${totalSales.toLocaleString()}`}
            change="Today"
          />

          <StatCard
            icon="🛒"
            title="Total Purchases"
            value={`₹${totalPurchases.toLocaleString()}`}
            change="Recorded"
          />

          <StatCard
            icon="💳"
            title="Total Expenses"
            value={`₹${totalExpenses.toLocaleString()}`}
            change="Recorded"
          />

          <StatCard
            icon="📈"
            title="Estimated Profit"
            value={`₹${estimatedProfit.toLocaleString()}`}
            change="Sales - Cost"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Sales Report</h2>
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Value</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Today's Sales</td>
                <td>
                  <strong>₹45,850</strong>
                </td>
              </tr>

              <tr>
                <td>Invoices</td>
                <td>
                  <strong>4</strong>
                </td>
              </tr>

              <tr>
                <td>Paid Invoices</td>
                <td>
                  <strong>3</strong>
                </td>
              </tr>

              <tr>
                <td>Pending Invoices</td>
                <td>
                  <strong>1</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Purchase Report</h2>
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id}>
                  <td>{purchase.supplier}</td>

                  <td>{purchase.product}</td>

                  <td>{purchase.quantity}</td>

                  <td>
                    <strong>
                      ₹{purchase.total}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Expense Report</h2>
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.category}</td>

                  <td>
                    {expense.description || "-"}
                  </td>

                  <td>
                    <strong>
                      ₹{expense.amount}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Business Summary</h2>
        </div>

        <div className="table-card">
          <table>
            <tbody>
              <tr>
                <td>Total Customers</td>
                <td>
                  <strong>
                    {customers.length}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Total Products</td>
                <td>
                  <strong>
                    {products.length}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Stock Value</td>
                <td>
                  <strong>
                    ₹{stockValue.toLocaleString()}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Total Purchases</td>
                <td>
                  <strong>
                    ₹{totalPurchases.toLocaleString()}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>Total Expenses</td>
                <td>
                  <strong>
                    ₹{totalExpenses.toLocaleString()}
                  </strong>
                </td>
              </tr>

              <tr>
                <td>
                  <strong>Estimated Profit</strong>
                </td>

                <td>
                  <strong>
                    ₹{estimatedProfit.toLocaleString()}
                  </strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
/* =========================================================
   SETTINGS
========================================================= */

function Settings({
  settings,
  setSettings,
}) {
  const [form, setForm] = useState(settings);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function saveSettings(e) {
    e.preventDefault();

    setSettings(form);

    localStorage.setItem(
      "billpro-settings",
      JSON.stringify(form)
    );

    alert("Settings saved successfully!");
  }

  function resetSettings() {
    const defaultSettings = {
      businessName: "BillPro",
      ownerName: "Admin",
      phone: "",
      email: "",
      address: "",
      currency: "INR",
      gstEnabled: true,
      gstNumber: "",
      invoicePrefix: "INV-",
    };

    setForm(defaultSettings);
    setSettings(defaultSettings);

    localStorage.setItem(
      "billpro-settings",
      JSON.stringify(defaultSettings)
    );

    alert("Settings reset successfully!");
  }

  return (
    <div className="page-content">
      <section className="section">

        <div className="section-header">
          <div>
            <h2>Settings</h2>
            <p>
              Manage your business and billing settings
            </p>
          </div>
        </div>

        <form
          className="table-card"
          onSubmit={saveSettings}
          style={{
            padding: "25px",
          }}
        >

          {/* BUSINESS INFORMATION */}

          <h3>Business Information</h3>

          <div className="settings-grid">

            <div className="form-group">
              <label>Business Name</label>

              <input
                type="text"
                name="businessName"
                value={form.businessName}
                onChange={handleChange}
                placeholder="Business name"
              />
            </div>

            <div className="form-group">
              <label>Owner Name</label>

              <input
                type="text"
                name="ownerName"
                value={form.ownerName}
                onChange={handleChange}
                placeholder="Owner name"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone number"
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
              />
            </div>

            <div className="form-group full-width">
              <label>Business Address</label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Business address"
                rows="3"
              />
            </div>

          </div>

          <hr />

          {/* BILLING SETTINGS */}

          <h3>Billing Settings</h3>

          <div className="settings-grid">

            <div className="form-group">
              <label>Currency</label>

              <select
                name="currency"
                value={form.currency}
                onChange={handleChange}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Invoice Prefix</label>

              <input
                type="text"
                name="invoicePrefix"
                value={form.invoicePrefix}
                onChange={handleChange}
                placeholder="INV-"
              />
            </div>

            <div className="form-group">
              <label>GST Number</label>

              <input
                type="text"
                name="gstNumber"
                value={form.gstNumber}
                onChange={handleChange}
                placeholder="GST number"
              />
            </div>

            <div className="form-group">
              <label>GST</label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  name="gstEnabled"
                  checked={form.gstEnabled}
                  onChange={handleChange}
                />

                <span>
                  {form.gstEnabled
                    ? "GST Enabled"
                    : "GST Disabled"}
                </span>
              </label>
            </div>

          </div>

          <hr />

          {/* ACCOUNT */}

          <h3>Account</h3>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              padding: "15px",
              background: "#f8fafc",
              borderRadius: "10px",
              marginBottom: "25px",
            }}
          >
            <div className="avatar">
              {form.ownerName
                ? form.ownerName.charAt(0).toUpperCase()
                : "A"}
            </div>

            <div>
              <strong>
                {form.ownerName || "Admin"}
              </strong>

              <p style={{ margin: "4px 0" }}>
                Administrator
              </p>

              <small>
                {form.email || "No email added"}
              </small>
            </div>
          </div>

          {/* BUTTONS */}

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >

            <button
              type="button"
              className="view-button"
              onClick={resetSettings}
            >
              Reset
            </button>

            <button
              type="submit"
              className="create-invoice-button"
            >
              💾 Save Settings
            </button>

          </div>

        </form>

      </section>
    </div>
  );
}
/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
  change,
  warning,
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-icon">
          {icon}
        </div>

        <span
          className={`change ${
            warning ? "warning" : ""
          }`}
        >
          {change}
        </span>
      </div>

      <p>{title}</p>

      <h2>{value}</h2>
    </div>
  );
}

/* =========================================================
   ACTION CARD
========================================================= */

function ActionCard({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      className="action-card"
      onClick={onClick}
    >
      <div className="action-icon">
        {icon}
      </div>

      <div>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
    </button>
  );
}

/* =========================================================
   SALE
========================================================= */

function Sale({
  invoice,
  customer,
  date,
  amount,
  status,
}) {
  return (
    <tr>
      <td>
        <strong>{invoice}</strong>
      </td>

      <td>{customer}</td>

      <td>{date}</td>

      <td>
        <strong>{amount}</strong>
      </td>

      <td>
        <span
          className={`status ${
            status === "Paid"
              ? "paid"
              : "pending"
          }`}
        >
          {status}
        </span>
      </td>
    </tr>
  );
}

export default App;