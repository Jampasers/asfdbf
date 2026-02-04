// components/ProductCard.tsx
import { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-cyan-700/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-900/20">
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-zinc-400 mb-4 min-h-[60px]">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-cyan-400">
            Rp{product.price.toLocaleString("id-ID")}
          </span>
          <a
            href="https://wa.me/6285721331216"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-indigo-700 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Order Sekarang
          </a>
        </div>
      </div>
    </div>
  );
}
