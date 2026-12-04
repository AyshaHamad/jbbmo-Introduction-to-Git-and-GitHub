import React from 'react';

export default function AboutUs() {
  return (
    <section className="about section" id="about">
      <div className="about-image" role="img" aria-label="Sunlit green plants in a calm home" />
      <div className="about-copy">
        <p className="eyebrow">ROOTED IN NATURE</p>
        <h2>A little more green, a lot more life.</h2>
        <p>At Paradise Nursery, we believe every space deserves the calm and beauty of nature. We make it simple to bring home thoughtfully selected plants that brighten your rooms and your everyday routine.</p>
        <p>From easy-care favourites to statement leaves, our collection helps every plant lover find their perfect match.</p>
        <a className="text-link" href="#shop">Explore our plants <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
