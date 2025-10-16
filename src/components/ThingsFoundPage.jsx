import React, { useState } from 'react';

export default function ThingsFoundPage({ foundItems = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredItems = foundItems.filter(item => {
    const matchesSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(foundItems.map(item => item.category))];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Things Found</h1>
        <p style={styles.subtitle}>Browse items found by our community members</p>
      </div>

      {foundItems.length > 0 && (
        <div style={styles.filterSection}>
          <span style={styles.filterLabel}>Filter:</span>
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={styles.select}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Search by item name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>
      )}

      {filteredItems.length > 0 ? (
        <div style={styles.grid}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                ...styles.card,
                transform: hoveredCard === item.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === item.id 
                  ? '0 8px 20px rgba(0,0,0,0.2)' 
                  : '0 4px 12px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.imageContainer}>
                {item.image ? (
                  <img src={item.image} alt={item.itemName} style={styles.image} />
                ) : (
                  <div style={styles.noImage}>📦</div>
                )}
              </div>
              <div style={styles.cardContent}>
                <span style={styles.categoryBadge}>{item.category}</span>
                <h3 style={styles.itemName}>{item.itemName}</h3>
                <div style={styles.infoRow}>
                  <span style={styles.icon}>📍</span>
                  <span style={styles.infoText}>{item.location}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.icon}>📅</span>
                  <span style={styles.infoText}>
                    {new Date(item.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                {item.contact && (
                  <div style={styles.contactRow}>
                    <span style={styles.icon}>📞</span>
                    <span style={styles.contactText}>{item.contact}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🔍</div>
          <h2 style={styles.emptyTitle}>
            {foundItems.length === 0 ? 'No Items Found Yet' : 'No Results Found'}
          </h2>
          <p style={styles.emptyText}>
            {foundItems.length === 0 
              ? 'Be the first to report a found item and help reunite people with their belongings!'
              : 'Try adjusting your search or filter criteria to find what you\'re looking for.'}
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#bba38c',
    padding: '50px 80px'
  },
  header: {
    maxWidth: '1200px',
    margin: '0 auto 50px',
    textAlign: 'center'
  },
  title: {
    fontSize: '3rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '15px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#f1f1f1',
    fontWeight: '400'
  },
  filterSection: {
    maxWidth: '1200px',
    margin: '0 auto 40px',
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: '20px',
    borderRadius: '15px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
  },
  filterLabel: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#3b2e2a'
  },
  select: {
    padding: '12px 18px',
    fontSize: '15px',
    border: '1px solid #cfcfcf',
    borderRadius: '10px',
    backgroundColor: 'white',
    cursor: 'pointer',
    outline: 'none',
    color: '#3b2e2a',
    fontWeight: '500'
  },
  searchInput: {
    flex: 1,
    minWidth: '250px',
    padding: '12px 18px',
    fontSize: '15px',
    border: '1px solid #cfcfcf',
    borderRadius: '10px',
    outline: 'none',
    backgroundColor: 'white'
  },
  grid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '30px'
  },
  card: {
    backgroundColor: '#f2f2f2',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  imageContainer: {
    width: '100%',
    height: '220px',
    backgroundColor: '#e0e0e0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  noImage: {
    fontSize: '64px',
    color: '#a1836b'
  },
  cardContent: {
    padding: '25px'
  },
  categoryBadge: {
    display: 'inline-block',
    padding: '6px 14px',
    fontSize: '13px',
    fontWeight: '600',
    borderRadius: '20px',
    backgroundColor: '#a1836b',
    color: 'white',
    marginBottom: '15px'
  },
  itemName: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#3b2e2a',
    marginBottom: '15px',
    marginTop: '0'
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '15px',
    color: '#3b2e2a',
    marginBottom: '10px'
  },
  icon: {
    fontSize: '18px'
  },
  infoText: {
    fontWeight: '500'
  },
  contactRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '15px',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #d0d0d0'
  },
  contactText: {
    fontWeight: '600',
    color: '#a1836b'
  },
  emptyState: {
    maxWidth: '600px',
    margin: '80px auto',
    textAlign: 'center',
    padding: '60px 30px',
    backgroundColor: '#f2f2f2',
    borderRadius: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  },
  emptyIcon: {
    fontSize: '80px',
    marginBottom: '25px',
    opacity: '0.5'
  },
  emptyTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#3b2e2a',
    marginBottom: '15px'
  },
  emptyText: {
    fontSize: '1.1rem',
    color: '#666',
    lineHeight: '1.6'
  }
};