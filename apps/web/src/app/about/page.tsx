import React from 'react'

export default function AboutPage() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#0070f3' }}>
        About ThemeShare
      </h1>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem', color: '#666' }}>
        ThemeShare is a platform dedicated to connecting theme creators and users. 
        Our mission is to provide a seamless experience for sharing, discovering, 
        and customizing digital themes across various platforms.
      </p>
      
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#333' }}>
          Our Vision
        </h2>
        <p style={{ fontSize: '1rem', lineHeight: '1.6', color: '#666' }}>
          We believe that everyone should have access to beautiful, well-designed themes 
          that enhance their digital experience. Whether you're a creator looking to 
          share your work or a user seeking the perfect theme, ThemeShare is here to help.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#333' }}>
          Features
        </h2>
        <ul style={{ fontSize: '1rem', lineHeight: '1.6', color: '#666', paddingLeft: '2rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>Browse thousands of high-quality themes</li>
          <li style={{ marginBottom: '0.5rem' }}>Upload and share your own creations</li>
          <li style={{ marginBottom: '0.5rem' }}>Connect with a community of designers</li>
          <li style={{ marginBottom: '0.5rem' }}>Discover trending and popular themes</li>
          <li style={{ marginBottom: '0.5rem' }}>Get feedback and improve your designs</li>
        </ul>
      </section>
    </main>
  )
}