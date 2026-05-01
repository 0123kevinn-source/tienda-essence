import React, { useState, useCallback, useMemo } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import ProductCard from './components/ProductCard';
import WhatsAppButton from './components/WhatsAppButton';

/**
 * TIENDA DE PERFUMES
 * Versión corregida y funcional
 */

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
          <h1 className="text-white text-2xl">
            Error al cargar la aplicación
          </h1>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState('todos');
  const [favorites, setFavorites] = useState(new Set());

  // Productos
  const productosData = useMemo(() => [
    {
      id: 1,
      nombre: "Blue de channel",
      categoria: "perfumes-hombre",
      precio: "$89.99",
      imagen: "https://reviell.com/wp-content/uploads/2025/03/P8166-Chanel-Bleu-de-Chanel-Eau-de-Parfum-for-men-Review.jpg",
      descripcion: "Notas de madera y especias",
      rating: 4.8
    },
    {
      id: 2,
      nombre: "Desodorante Sport Hombre",
      categoria: "desodorante-hombre",
      precio: "$24.99",
      imagen: "https://belcorpcolombia.vtexassets.com/arquivos/ids/1045914-800-800?v=638923519669930000&width=800&height=800&aspect=true",
      descripcion: "12h de protección",
      rating: 4.6
    },
    {
      id: 3,
      nombre: "coco noir chanel",
      categoria: "perfumes-mujer",
      precio: "$94.99",
      imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop",
      descripcion: "Floral y romántico",
      rating: 4.9
    },
    {
      id: 4,
      nombre: "Desodorante Floral Mujer",
      categoria: "desodorante-mujer",
      precio: "$26.99",
      imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1200&auto=format&fit=crop",
      descripcion: "Aroma delicado y duradero",
      rating: 4.7
    },
    {
      id: 5,
      nombre: "Fragancia Infantil Dulce",
      categoria: "perfumes-nino",
      precio: "$39.99",
      imagen: "https://esikacolombia.vtexassets.com/arquivos/ids/1110306/200118767-producto.jpg?v=639105954811630000",
      descripcion: "Suave y seguro para niños",
      rating: 4.5
    },
    {
      id: 6,
      nombre: "Colonia Frutal Niño",
      categoria: "perfumes-nino",
      precio: "$44.99",
      imagen: "https://ecommerce.surtifamiliar.com/backend/admin/backend/web/archivosDelCliente/items/images/20220714114049-EMPTY-COLONIA-ARRURRU-x800ml-AZUL-35704202207141140496254.webp",
      descripcion: "Aromas alegres y divertidos",
      rating: 4.6
    },
    {
      id: 7,
      nombre: "You intense ",
      categoria: "perfumes-hombre",
      precio: "$99.99",
      imagen: "https://images.pexels.com/photos/9202848/pexels-photo-9202848.jpeg?_gl=1*1tzb8ex*_ga*OTMxOTIyMzAuMTc3NzY1NDU5Mw..*_ga_8JE65Q40S6*czE3Nzc2NTQ1OTMkbzEkZzEkdDE3Nzc2NTQ2ODckajQ5JGwwJGgw",
      descripcion: "Fresco y enérgico",
      rating: 4.8
    },
    {
      id: 8,
      nombre: "Lattafa yara",
      categoria: "perfumes-mujer",
      precio: "$129.99",
      imagen: "https://tuwa.co/cdn/shop/files/Pefumes-88.png?v=1737375112&q=80&w=1200&auto=format&fit=crop",
      descripcion: "Edición premium",
      rating: 5.0
    }
  ], []);

  // Filtrar productos
  const productosFiltrados = useMemo(() => {
    if (activeCategory === 'todos') {
      return productosData;
    }

    return productosData.filter(
      p => p.categoria === activeCategory
    );
  }, [activeCategory, productosData]);

  // Añadir carrito
  const handleAddCart = useCallback((producto) => {
    setCartCount(prev => prev + 1);

    console.log('Añadido:', producto.nombre);

    alert(`✨ ${producto.nombre} añadido al carrito`);
  }, []);

  // Favoritos
  const handleFavorite = useCallback((productId, isFavorited) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);

      if (isFavorited) {
        newFavorites.add(productId);
      } else {
        newFavorites.delete(productId);
      }

      return newFavorites;
    });
  }, []);

  const categories = [
    { value: 'todos', label: '🌟 TODOS' },
    { value: 'perfumes-hombre', label: '👨 HOMBRE' },
    { value: 'perfumes-mujer', label: '👩 MUJER' },
    { value: 'perfumes-nino', label: '👶 NIÑOS' },
    { value: 'desodorante-hombre', label: '💪 DESODORANTE H' },
    { value: 'desodorante-mujer', label: '💄 DESODORANTE M' }
  ];

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <WhatsAppButton />
        {/* Fondo animado */}
<div className="fixed inset-0 overflow-hidden pointer-events-none">

  <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

  <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

  <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

</div>

        {/* NAVBAR */}
        <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-black/20 border-b border-white/10 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

            <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              ✨ ESSENCE
            </h1>

            <div className="flex items-center gap-6">

              <button className="text-white hover:text-pink-400 transition-colors">
                <ShoppingCart size={24} />

                {cartCount > 0 && (
                  <span className="ml-2 bg-pink-500 px-2 py-1 rounded-full text-xs font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button className="text-white hover:text-pink-400 transition-colors">
                <Heart size={24} fill={favorites.size > 0 ? 'currentColor' : 'none'} />

                {favorites.size > 0 && (
                  <span className="ml-2 bg-red-500 px-2 py-1 rounded-full text-xs font-bold text-white">
                    {favorites.size}
                  </span>
                )}
              </button>

            </div>
          </div>
        </nav>

        <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">

  {/* Fondo */}
  <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-slate-900"></div>

  {/* Glow */}
  <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

  {/* Contenido */}
  <div className="relative z-10 text-center px-6">

    <p className="text-pink-400 font-semibold tracking-[6px] mb-4">
      PERFUMES PREMIUM
    </p>

    <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white leading-tight mb-6">
      DESCUBRE TU
      <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
        ESENCIA
      </span>
    </h1>

    <p className="text-white/70 text-base sm:text-lg md:text-2xl max-w-2xl mx-auto mb-10">
      Fragancias exclusivas para hombres, mujeres y niños.
      Elegancia, lujo y personalidad en cada aroma.
    </p>

    <div className="flex flex-wrap justify-center gap-4">

      <button
        onClick={() => window.scrollTo({ top: 700, behavior: 'smooth' })}
        className="bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition-all duration-300 text-white font-bold px-6 sm:px-10 py-3 sm:py-4 rounded-full shadow-2xl"
      >
        VER CATÁLOGO
      </button>

      <button
        className="border border-white/20 backdrop-blur-xl bg-white/10 hover:bg-white/20 transition-all duration-300 text-white font-bold px-6 sm:px-10 py-3 sm:py-4 rounded-full"
      >
        PERFUMES TOP
      </button>

    </div>

  </div>
</div>
        {/* FILTROS */}
        <div className="max-w-7xl mx-auto px-4 py-8 mb-4">

          <div className="flex flex-wrap gap-3 justify-center">

            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                  activeCategory === cat.value
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_10px_40px_rgba(168,85,247,0.35)] scale-105'
                    : 'bg-slate-800 text-white/70 hover:text-white border border-purple-500/30'
                }`}
              >
                {cat.label}
              </button>
            ))}

          </div>
        </div>

        {/* PRODUCTOS */}
        <div className="max-w-7xl mx-auto px-4 pb-20">

          <div className="text-white/60 text-sm mb-4">
            Mostrando {productosFiltrados.length} productos
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {productosFiltrados.map((producto, index) => (
              <ProductCard
                key={producto.id}
                producto={producto}
                index={index}
                onAddCart={handleAddCart}
                onFavorite={handleFavorite}
              />
            ))}

          </div>
        </div>

        {/* FOOTER */}
        <footer className="bg-slate-900/95 border-t border-purple-500/20 py-12 mt-20">

          <div className="max-w-7xl mx-auto px-4 text-center">

            <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              ✨ ESSENCE
            </h3>

            <p className="text-white/60 mb-2">
              Fragancias que transforman momentos
            </p>

            <p className="text-white/40 text-sm">
              © 2024 ESSENCE - Todos los derechos reservados
            </p>

          </div>

        </footer>

      </div>
    </ErrorBoundary>
  );
}