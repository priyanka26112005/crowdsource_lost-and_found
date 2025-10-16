import React, { useState } from 'react';

export default function ReportFoundItem({ onItemSubmit }) {
  const [formData, setFormData] = useState({
    category: '',
    itemName: '',
    location: '',
    date: '',
    image: null,
    imagePreview: null,
    contact: ''
  });
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ 
          ...formData, 
          image: file.name,
          imagePreview: reader.result 
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.category || !formData.itemName || !formData.location || 
        !formData.date || !formData.contact) {
      setMessage('Please fill in all required fields');
      return;
    }

    const newItem = {
      id: Date.now(),
      category: formData.category,
      itemName: formData.itemName,
      location: formData.location,
      date: formData.date,
      image: formData.imagePreview,
      contact: formData.contact,
      timestamp: new Date().toISOString()
    };

    if (onItemSubmit) {
      onItemSubmit(newItem);
    }

    setMessage('Report submitted successfully!');
    
    setTimeout(() => {
      setFormData({
        category: '',
        itemName: '',
        location: '',
        date: '',
        image: null,
        imagePreview: null,
        contact: ''
      });
      setMessage('');
    }, 2000);
  };

  return (
    <div style={styles.body}>
      <main style={styles.container}>
        <section style={styles.info}>
          <h1 style={styles.infoH1}>
            Report Your <span style={styles.infoSpan}>Found Item</span>
          </h1>
          <p style={styles.infoP}>
            Help others connect with their belongings. Submit details about what you found 
            and where you found it. The community will help you back!
          </p>
          <blockquote style={styles.blockquote}>
            "Be someone who helps things get found."
          </blockquote>
        </section>

        <section style={styles.formBox}>
          <h2 style={styles.formH2}>Found Item Details</h2>

          <div>
            <label style={styles.label}>Category *</label>
            <select 
              name="category" 
              value={formData.category}
              onChange={handleInputChange}
              style={styles.input}
              required
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Documents">Documents</option>
              <option value="Bags">Bags & Wallets</option>
              <option value="Clothing">Clothing</option>
              <option value="Keys">Keys</option>
              <option value="Jewelry">Jewelry</option>
              <option value="Books">Books & Stationery</option>
              <option value="Accessories">Accessories</option>
              <option value="Cash">Cash / Money</option>
              <option value="ID Cards">ID Cards</option>
              <option value="Others">Others</option>
            </select>

            <label style={styles.label}>Item Name *</label>
            <input 
              type="text" 
              name="itemName"
              value={formData.itemName}
              onChange={handleInputChange}
              placeholder="e.g. Black Wallet"
              style={styles.input}
              required 
            />

            <label style={styles.label}>Location *</label>
            <input 
              type="text" 
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Where it was found?"
              style={styles.input}
              required 
            />

            <label style={styles.label}>Date *</label>
            <input 
              type="date" 
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              style={styles.input}
              required 
            />

            <label style={styles.label}>Upload Image</label>
            <input 
              type="file" 
              name="image"
              onChange={handleFileChange}
              accept="image/*"
              style={styles.input}
            />
            {formData.image && (
              <p style={styles.fileInfo}>Selected: {formData.image}</p>
            )}

            <label style={styles.label}>Contact Information *</label>
            <input 
              type="text" 
              name="contact"
              value={formData.contact}
              onChange={handleInputChange}
              placeholder="Phone / Email"
              style={styles.input}
              required 
            />

            <button 
              onClick={handleSubmit}
              style={styles.btn}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#8e6d56'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#a1836b'}
            >
              Submit Report
            </button>

            {message && (
              <p style={{
                ...styles.message,
                color: message.includes('successfully') ? '#2d5a2d' : '#a13636'
              }}>
                {message}
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  body: {
    margin: 0,
    fontFamily: '"Segoe UI", sans-serif',
    backgroundColor: '#bba38c',
    color: '#3b2e2a',
    minHeight: '100vh'
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: '90vh',
    padding: '0 80px',
    gap: '50px',
    flexWrap: 'wrap'
  },
  info: {
    flex: 1,
    minWidth: '300px'
  },
  infoH1: {
    fontSize: '2.3rem',
    fontWeight: 700,
    color: '#fff',
    margin: '0 0 15px 0'
  },
  infoSpan: {
    color: '#3b2e2a'
  },
  infoP: {
    fontSize: '1rem',
    margin: '15px 0 20px',
    color: '#f1f1f1',
    lineHeight: 1.6
  },
  blockquote: {
    fontStyle: 'italic',
    color: '#3b2e2a',
    borderLeft: '3px solid #3b2e2a',
    paddingLeft: '10px',
    margin: '20px 0'
  },
  formBox: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: '40px',
    borderRadius: '20px',
    width: '100%',
    maxWidth: '450px',
    boxShadow: '0px 4px 10px rgba(0,0,0,0.1)'
  },
  formH2: {
    textAlign: 'center',
    color: '#3b2e2a',
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    marginTop: '10px',
    fontWeight: 600,
    color: '#3b2e2a'
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: '1px solid #cfcfcf',
    fontSize: '14px',
    backgroundColor: '#fff',
    height: '40px',
    boxSizing: 'border-box'
  },
  btn: {
    width: '100%',
    backgroundColor: '#a1836b',
    color: 'white',
    padding: '15px',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: '0.3s',
    marginTop: '10px'
  },
  message: {
    textAlign: 'center',
    marginTop: '10px',
    fontWeight: 600
  },
  fileInfo: {
    fontSize: '12px',
    color: '#666',
    marginTop: '-10px',
    marginBottom: '10px'
  }
};