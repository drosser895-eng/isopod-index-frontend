import React, { useState, useEffect, useMemo } from 'react';
import Card from '../components/Card';
import FilterBar from '../components/FilterBar';
import LoadingSpinner from '../components/common/LoadingSpinner'; // Import LoadingSpinner
import './Catalog.css';

const mockIsopods = [
  {
    id: 1,
    title: 'Armadillidium vulgare',
    imageUrl: 'https://via.placeholder.com/300x200.png?text=A.+vulgare',
    description: 'The common pill bug, a hardy and popular species for beginners.',
    difficulty: 'easy',
  },
  {
    id: 2,
    title: 'Porcellio scaber',
    imageUrl: 'https://via.placeholder.com/300x200.png?text=P.+scaber',
    description: 'Known as the dairy cow isopod, this species is known for its striking black and white coloration.',
    difficulty: 'medium',
  },
  {
    id: 3,
    title: 'Cubaris sp. "Rubber Ducky"',
    imageUrl: 'https://via.placeholder.com/300x200.png?text=Rubber+Ducky',
    description: 'A highly sought-after species with a unique rubber ducky-like appearance.',
    difficulty: 'hard',
  },
  {
    id: 4,
    title: 'Porcellionides pruinosus',
    imageUrl: 'https://via.placeholder.com/300x200.png?text=P.+pruinosus',
    description: 'Also known as "Powder Blue" or "Powder Orange" isopods, very active and fast.',
    difficulty: 'easy',
  },
  {
    id: 5,
    title: 'Trichorhina tomentosa',
    imageUrl: 'https://via.placeholder.com/300x200.png?text=T.+tomentosa',
    description: 'Dwarf white isopods, excellent as a clean-up crew in terrariums.',
    difficulty: 'easy',
  },
];

const Catalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [isLoading, setIsLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5 seconds loading time

    return () => clearTimeout(timer);
  }, []);

  const filteredIsopods = useMemo(() => {
    return mockIsopods.filter((isopod) => {
      const matchesSearch =
        isopod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        isopod.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDifficulty =
        selectedDifficulty === '' || isopod.difficulty === selectedDifficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [searchTerm, selectedDifficulty]);

  return (
    <div>
      <h2>Isopod Catalog</h2>
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
      />
      {isLoading ? (
        <LoadingSpinner /> // Display spinner while loading
      ) : (
        <div className="catalog-grid">
          {filteredIsopods.length > 0 ? (
            filteredIsopods.map((isopod) => (
              <Card
                key={isopod.id}
                title={isopod.title}
                imageUrl={isopod.imageUrl}
                description={isopod.description}
              />
            ))
          ) : (
            <p>No isopods found matching your criteria.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Catalog;
