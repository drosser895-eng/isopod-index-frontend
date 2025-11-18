import React from 'react';
import './SpeciesDetailPage.css';

const mockSpeciesData = {
  id: 'armadillidium-vulgare',
  name: 'Armadillidium vulgare',
  commonName: 'Common Pill Bug',
  description: 'Armadillidium vulgare, the common pill bug, is a widespread terrestrial isopod native to Europe but introduced to many parts of the world. They are known for their ability to roll into a ball (conglobate) when disturbed, a defense mechanism against predators. They are a hardy and popular species for beginners in isopod husbandry due to their adaptability and ease of care.',
  imageUrl: 'https://via.placeholder.com/600x400.png?text=Armadillidium+vulgare',
  care: {
    difficulty: 'Easy',
    size: 'Up to 18mm',
    humidity: 'Medium (50-70%)',
    temperature: '68-78°F (20-26°C)',
    substrate: 'Moist sphagnum moss, leaf litter, decaying wood',
    ventilation: 'Moderate',
  },
  breeding: 'Prolific, easy to breed.',
  morphs: ['Wild Type', 'Magic Potion', 'Orange Vigor'],
};

const SpeciesDetailPage: React.FC = () => {
  // In a real application, you would use useParams from react-router-dom
  // to get the species ID and fetch data from an API.
  const species = mockSpeciesData;

  return (
    <div className="species-detail-page">
      <img src={species.imageUrl} alt={species.name} className="species-image" loading="lazy" />
      <h2 className="species-name">{species.name}</h2>
      <p className="species-common-name">({species.commonName})</p>
      <p className="species-description">{species.description}</p>

      <section className="care-info">
        <h3>Care Information</h3>
        <ul>
          <li><strong>Difficulty:</strong> {species.care.difficulty}</li>
          <li><strong>Size:</strong> {species.care.size}</li>
          <li><strong>Humidity:</strong> {species.care.humidity}</li>
          <li><strong>Temperature:</strong> {species.care.temperature}</li>
          <li><strong>Substrate:</strong> {species.care.substrate}</li>
          <li><strong>Ventilation:</strong> {species.care.ventilation}</li>
        </ul>
      </section>

      <section className="breeding-info">
        <h3>Breeding</h3>
        <p>{species.breeding}</p>
      </section>

      <section className="morphs-info">
        <h3>Morphs</h3>
        <ul>
          {species.morphs.map((morph, index) => (
            <li key={index}>{morph}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default SpeciesDetailPage;
