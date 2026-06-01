// Nombre de photos à afficher dans la galerie
const PHOTOS_COUNT = 8;

export default function PhotoGallery() {
  // Générer un tableau d'index pour itérer
  const photos = Array.from({ length: PHOTOS_COUNT }, (_, i) => i + 1);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* En-tête avec fond vert */}
      <div className="px-6 py-4" style={{ backgroundColor: '#1B4D3E' }}>
        <h2 className="text-xl font-bold" style={{ color: '#CC7722' }}>
          Galerie photos
        </h2>
        <p className="text-gray-300 text-sm mt-1">
          Nos moments forts en images
        </p>
      </div>

      {/* Grille des photos */}
      <div className="p-5">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((_, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden shadow-sm transition-transform duration-300 hover:scale-105 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #e0e0e0 0%, #c0c0c0 100%)'
              }}
            >
              <div className="w-full h-full flex flex-col items-center justify-center">
                <span className="text-gray-600 text-xs font-medium px-2 py-1 rounded-full bg-white bg-opacity-50">
                  Photo à venir
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Message supplémentaire */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Plus de photos à venir prochainement...
        </p>
      </div>
    </div>
  );
}