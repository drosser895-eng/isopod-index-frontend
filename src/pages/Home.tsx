import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Tooltip from '../components/common/Tooltip'; // Import Tooltip
import './Home.css';

const Home: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="home-page">
      <section className="hero-section">
        <h1>Discover the Fascinating World of Isopods</h1>
        <p className="hero-subtitle">Your ultimate community-driven resource for all things isopod.</p>
        <div className="hero-buttons">
          <Link to="/catalog">
            <Button variant="primary">Explore Catalog</Button>
          </Link>
          <Tooltip content="Click to learn more about our mission.">
            <Button onClick={openModal} variant="secondary">Learn More</Button>
          </Tooltip>
        </div>
      </section>

      <section className="introduction-section">
        <h2>What are Isopods?</h2>
        <p>Isopods are an incredibly diverse order of crustaceans that includes woodlice, pill bugs, and their aquatic relatives. These fascinating creatures play vital roles in ecosystems, from decomposing organic matter to serving as food sources for other animals. They come in a stunning array of colors, patterns, and sizes, making them popular pets and subjects of study for enthusiasts worldwide.</p>
        <p>The Isopod Index is dedicated to cataloging these amazing creatures, providing care information, and fostering a vibrant community of collectors and researchers.</p>
      </section>

      <section className="features-section">
        <h2>Key Features</h2>
        <div className="feature-list">
          <div className="feature-item">
            <h3>Comprehensive Catalog</h3>
            <p>Browse a growing database of isopod species with detailed descriptions and images.</p>
            <Link to="/catalog"><Button variant="primary">View Catalog</Button></Link>
          </div>
          <div className="feature-item">
            <h3>Community Submissions</h3>
            <p>Contribute to the index by submitting new species, morphs, and care information.</p>
            <Link to="/submit"><Button variant="secondary">Submit Isopod</Button></Link>
          </div>
          <div className="feature-item">
            <h3>Care Guides</h3>
            <p>Find essential care requirements for various species to ensure your isopods thrive.</p>
            {/* Placeholder for future care guides page */}
            <Button variant="secondary" disabled>Coming Soon</Button>
          </div>
        </div>
      </section>

      <Modal isOpen={isModalOpen} onClose={closeModal} title="About Isopod Index">
        <p>This is a community-driven website for isopod collectors.</p>
        <p>Here you can find a catalog of various isopod species, submit new ones, and learn more about their care.</p>
        <Button onClick={closeModal} variant="secondary">Close</Button>
      </Modal>
    </div>
  );
};

export default Home;
