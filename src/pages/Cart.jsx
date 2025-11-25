import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(items);
  }, []);

  function updateQuantity(productId, amount) {
    let updatedCart = cartItems.map((item) => {
      if (item.id === productId) {
        const newQuantity = (item.quantity || 0) + amount;
        return { ...item, quantity: Math.max(0, newQuantity) }; // Kuantitas tidak boleh kurang dari 0
      }
      return item;
    });

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage")); // Memicu event untuk update navbar
  }

  function removeFromCart(productId) {
    const updatedCart = cartItems.filter((item) => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  }

  const totalPrice = cartItems.reduce((total, item) => {
    // Pastikan price dan quantity adalah angka
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return total + price * quantity;
  }, 0);

  const totalQuantity = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-semibold mb-4">Keranjang Belanja</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold mb-4">Keranjang Anda kosong</h2>
            <p className="text-gray-600 mb-6">Sepertinya Anda belum menambahkan apa pun ke keranjang Anda.</p>
            <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors">
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-4">
            {/* Daftar Item Keranjang */}
            <div className="md:w-3/4">
              <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left font-semibold">Produk</th>
                      <th className="text-left font-semibold">Harga</th>
                      <th className="text-left font-semibold">Kuantitas</th>
                      <th className="text-left font-semibold">Total</th>
                      <th className="text-left font-semibold"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="py-4">
                          <div className="flex items-center">
                            <img className="h-16 w-16 mr-4 rounded object-cover" src={item.image_url} alt={item.title} />
                            <span className="font-semibold">{item.title}</span>
                          </div>
                        </td>
                        <td className="py-4">Rp {Number(item.price).toLocaleString("id-ID")}</td>
                        <td className="py-4">
                          <div className="flex items-center border rounded">
                            <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 font-bold">
                              -
                            </button>
                            <span className="text-center w-8">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 font-bold">
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4 font-semibold">Rp {(Number(item.price) * item.quantity).toLocaleString("id-ID")}</td>
                        <td className="py-4">
                          <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Ringkasan Belanja */}
            <div className="md:w-1/4">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-semibold mb-4">Ringkasan Belanja</h2>
                <div className="flex justify-between mb-2">
                  <span>Total Harga ({totalQuantity} barang)</span>
                  <span>Rp {totalPrice.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Biaya Pengiriman</span>
                  <span>Gratis</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between mb-2 font-bold text-lg">
                  <span>Total</span>
                  <span>Rp {totalPrice.toLocaleString("id-ID")}</span>
                </div>
                <button className="bg-blue-600 text-white py-2 px-4 rounded-lg mt-4 w-full hover:bg-blue-700">Lanjut ke Checkout</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
