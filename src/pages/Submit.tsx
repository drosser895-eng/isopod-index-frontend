import React, { useState } from 'react';
import Input from '../components/common/Input';
import Textarea from '../components/common/Textarea';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import './Submit.css';

const Submit: React.FC = () => {
  const [isopodName, setIsopodName] = useState('');
  const [species, setSpecies] = useState('');
  const [description, setDescription] = useState('');
  const [habitat, setHabitat] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const difficultyOptions = [
    { value: '', label: 'Select Difficulty' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log({ isopodName, species, description, habitat, difficulty, imageUrl });
    alert('Isopod submitted! (Check console for data)');
  };

  return (
    <div className="submit-page">
      <h2>Submit a New Isopod</h2>
      <p>Help us grow the Isopod Index by submitting new species or morphs!</p>
      <form onSubmit={handleSubmit} className="submission-form">
        <Input
          id="isopodName"
          label="Isopod Common Name"
          type="text"
          value={isopodName}
          onChange={(e) => setIsopodName(e.target.value)}
          required
        />
        <Input
          id="species"
          label="Scientific Species Name"
          type="text"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          required
        />
        <Textarea
          id="description"
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          required
        />
        <Input
          id="habitat"
          label="Natural Habitat"
          type="text"
          value={habitat}
          onChange={(e) => setHabitat(e.target.value)}
          required
        />
        <Select
          id="difficulty"
          label="Care Difficulty"
          options={difficultyOptions}
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          required
        />
        <Input
          id="imageUrl"
          label="Image URL (Optional)"
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <Button type="submit">Submit Isopod</Button>
      </form>
    </div>
  );
};

export default Submit;
