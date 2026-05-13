import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../amplify/data/resource';
import './App.css';

const client = generateClient<Schema>();

export default function App() {
  const [images, setImages] = useState<Schema['PortfolioImage']['type'][]>([]);

  useEffect(() => {
    client.models.PortfolioImage.observeQuery().subscribe({
      next: ({ items }) => setImages([...items].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))),
    });
  }, []);

  return (
    <main>
      <header className="brand-header">
        <h1 className="title-text">BLAH BLAH</h1>
        <h2 className="subtitle-text">KANCHANABURI</h2>
      </header>
      <section className="gallery">
        {images.map((img) => (
          <div key={img.id} className="image-container">
            <div className="protection-overlay" onContextMenu={(e) => e.preventDefault()} />
            <img src={img.imagePath} alt={img.title} style={{ width: '100%', display: 'block' }} />
          </div>
        ))}
      </section>
    </main>
  );
}