import React, { useState, memo } from 'react';
import { Heart, Star, ShoppingCart } from 'lucide-react';

const ProductCard = memo(({ 
  producto, 
  index, 
  onAddCart,
  onFavorite 
}) => {

  const [isHovered, setIsHovered] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  // Validar producto
  if (!producto) {
    return null;
  }

  const handleAddCart = () => {
    if (onAddCart) {
      onAddCart(producto);
    }
  };

  const handleFavorite = () => {
    const newState = !isFavorited;

    setIsFavorited(newState);

    if (onFavorite) {
      onFavorite(producto.id, newState);
    }
  };

  return (
    <div
      className="group relative bg-white/10 backdrop-blur-xl border-white/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 border border-purple-500/20"
      style={{
        animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >

      {/* Fondo hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/0 to-purple-600/0 group-hover:from-purple-600/20 group-hover:via-pink-600/20 group-hover:to-purple-600/20 transition-all duration-500"></div>

      {/* Imagen */}
      <div className="relative h-68 bg-gradient-to-b from-purple-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden">

        <img src={producto.imagen} alt={producto.nombre} className="w-full h-64 object-cover rounded-t-2xl group-hover:scale-105 transition-all duration-700" />

        {/* Favorito */}
        <button
          onClick={handleFavorite}
          className="absolute top-4 right-4 bg-pink-500/90 hover:bg-pink-600 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart 
            size={20} 
            className={`text-white ${isFavorited ? 'fill-white' : ''}`}
          />
        </button>

      </div>

      {/* Contenido */}
      <div className="relative p-6">

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
          {producto.nombre}
        </h3>

        <p className="text-sm text-white/60 mb-3">
          {producto.descripcion}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">

          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={
                i < Math.floor(producto.rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-white/20"
              }
            />
          ))}

          <span className="text-xs text-white/60 ml-2">
            ({producto.rating})
          </span>

        </div>

        {/* Precio */}
        <div className="flex justify-between items-center gap-3">

          <span className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {producto.precio}
          </span>

          <button
            onClick={handleAddCart}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-lg transform hover:scale-110 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">
              Carrito
            </span>
          </button>

        </div>

        {/* Efecto hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse"></div>
          </div>
        )}

      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;