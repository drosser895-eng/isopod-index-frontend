import React from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import './styles/FilterBar.css';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (difficulty: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  onSearchChange,
  selectedDifficulty,
  onDifficultyChange,
}) => {
  const difficultyOptions = [
    { value: '', label: 'All Difficulties' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
  ];

  return (
    <div className="filter-bar">
      <Input
        id="search"
        label="Search Isopods"
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by name or description"
      />
      <Select
        id="difficultyFilter"
        label="Filter by Difficulty"
        options={difficultyOptions}
        value={selectedDifficulty}
        onChange={(e) => onDifficultyChange(e.target.value)}
      />
    </div>
  );
};

export default FilterBar;
