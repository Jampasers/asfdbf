// app/page.tsx
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import { products } from "./data/products";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            DankaStur
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-10">
            Produk Digital • Script • Bot
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
              <span>Cepat Sampai</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
              <span>Penjual Terpercaya</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
              <span>Support Aktif</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-indigo-700 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
            >
              Lihat Produk
            </a>
            <a
              href="https://wa.me/6285721331216"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-zinc-800 border border-zinc-700 rounded-xl font-bold text-lg hover:bg-zinc-700 transition-colors"
            >
              Order via WhatsApp / Discord
            </a>
          </div>
        </div>
      </section>

      {/* Product List Section */}
      <section id="products" className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">
          Produk Unggulan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-zinc-900 rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">100+</div>
              <p>Pembeli Puas</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">100%</div>
              <p>No Scam Garansi</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">
                5 Menit
              </div>
              <p>Respon Cepat</p>
            </div>
          </div>
        </div>
      </section>

      {/* How To Order Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Cara Order</h2>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {[
              {
                step: 1,
                title: "Pilih Produk",
                desc: "Klik tombol 'Order Sekarang'",
              },
              { step: 2, title: "Chat Admin", desc: "Kirim bukti pembayaran" },
              { step: 3, title: "Terima File", desc: "File dikirim instan!" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center mb-8 md:mb-0"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-900/30 flex items-center justify-center text-2xl font-bold text-cyan-400 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-center max-w-[200px]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
