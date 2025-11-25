import { useEffect, useState } from "react";
import { API_BASE_URL } from "../services/api";
import { getToken } from "../services/auth";

export default function Products() {
  const [products, setProducts] = useState([]);

  const token = getToken();
  const isAdmin = token ? JSON.parse(atob(token.split(".")[1])).role === "admin" : false;

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await fetch(`${API_BASE_URL}/products`);
    const data = await res.json();
    setProducts(data);
  }

  async function deleteProduct(id) {
    if (!confirm("Yakin hapus produk ini?")) return;

    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    alert(data.msg);
    load(); // refresh data setelah delete
  }

  function addToCart(product) {
    // Ambil data keranjang dari localStorage
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingProductIndex = cart.findIndex((item) => item.id === product.id);

    if (existingProductIndex !== -1) {
      // Produk sudah ada, tingkatkan kuantitas
      cart[existingProductIndex].quantity += 1;
    } else {
      // Produk belum ada, tambahkan dengan kuantitas 1
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Produk berhasil ditambahkan ke keranjang!");
    window.dispatchEvent(new Event("storage")); // Memicu event untuk update navbar
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      <div className="max-w-7xl mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mb-8 sm:mb-10 text-center">Jelajahi Produk Kami</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((p) => (
            <div
              key={p.id}
              onClick={() => !isAdmin && addToCart(p)}
              className="group relative flex flex-col bg-white border border-transparent rounded-sm shadow-sm overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <div className="aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
                <img src={p.image_url} alt={p.title} className="w-full h-full object-center object-cover" />
              </div>
              <div className="p-2 flex flex-col flex-1">
                {/* Judul Produk */}
                <p className="text-xs font-semibold text-gray-800 line-clamp-2 h-8" title={p.title}>
                  {p.title}
                </p>
                <div className="flex-grow" />
                {/* Bagian bawah kartu */}
                {isAdmin ? (
                  // Tampilan untuk Admin
                  <div className="mt-2 flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                    <a href={`/edit/${p.id}`} className="bg-gray-200 rounded-md p-2 text-blue-600 hover:bg-gray-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <button onClick={() => deleteProduct(p.id)} className="bg-gray-200 rounded-md p-2 text-red-600 hover:bg-gray-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                ) : (
                  // Tampilan untuk Pengguna Biasa
                  <>
                    <p className="mt-2 text-base font-semibold text-orange-500">
                      <span className="text-xs align-top">Rp</span>
                      {Number(p.price).toLocaleString("id-ID")}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                      <span>10rb+ terjual</span>
                      <span>Jakarta Barat</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
