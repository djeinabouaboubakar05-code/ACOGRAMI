'use client'

import { useState } from "react"
import NewsFilters from "./NewsFilters"
import NewsGrid from "./NewsGrid"

export default function ActualitesContent() {
  // L'état pour la catégorie active est géré ici
  const [activeCategory, setActiveCategory] = useState("tous")

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
      <div className="mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">À la une</h2>
        <p className="text-gray-500 text-sm mt-1">
          Explorez les événements et projets par catégories
        </p>
      </div>

      {/* Composant de filtres */}
      <NewsFilters 
        active={activeCategory} 
        onChange={setActiveCategory} 
      />

      {/* Grille d'actualités filtrée */}
      <NewsGrid 
        activeCategory={activeCategory} 
      />
    </div>
  )
}
