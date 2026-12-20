
import { useState } from 'react';
import './Slider.css';

function Slider() {
  const slides = [
    {
      image: '/images/slide1.jpg',
      title: 'Ideas Into Reality',
      description: 'Every great website begins with a simple idea.'
    },
    {
      image: '/images/slide2.jpg',
      title: 'Create Something Different',
      description: 'Design and development come together to create better experiences.'
    },
    {
      image: '/images/slide3.jpg',
      title: 'Explore New Possibilities',
      description: 'Keep learning, experimenting and building.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  function nextSlide() {
    setCurrentSlide((currentSlide + 1) % slides.length);
  }

  function previousSlide() {
    setCurrentSlide(
      (currentSlide - 1 + slides.length) % slides.length
    );
  }

  return (
    <section className="slider-section">
      <div className="slider-heading">
        <p className="section-label">A LITTLE INSPIRATION</p>
        <h2>Ideas Worth Exploring</h2>
      </div>

      <div className="slider">
        <img
          key={currentSlide}
          className="slider-image"
          src={slides[currentSlide].image}
          alt={slides[currentSlide].title}
        />

        <div className="slider-caption">
          <h3>{slides[currentSlide].title}</h3>
          <p>{slides[currentSlide].description}</p>
        </div>

        <button
          className="slider-arrow previous"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          &#8592;
        </button>

        <button
          className="slider-arrow next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          &#8594;
        </button>
      </div>

      <div className="slider-dots">
        {slides.map((slide, index) => (
          <button
            key={index}
            className={`slider-dot ${
              currentSlide === index ? 'selected' : ''
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Slider;
