import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [showContent, setShowContent] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [enlargedImage, setEnlargedImage] = useState(null);

  const images = [
    '/img/1.jpg',
    '/img/2.jpg',
    '/img/3.jpg',
    '/img/4.jpg',
    '/img/5.jpg',
    '/img/6.jpg',
    '/img/7.jpg',
    '/img/8.jpg'
  ];

  const message = `On behalf of my section, BSBA FM4BR, I would like to extend our deepest gratitude to you, Ma'am Eve. We are truly lucky to have you. Despite the many Problems we had within the section throughout our college journey kay pasaway kaayo mi, you never gave up on us. You continued to guide us not only through our lessons in textbooks but also through the lessons of life.

To be Honest ma'am many students you have touched and changed. You taught us the true essence of discipline. Yes, discipline is hard. There were moments na ma hate naka namo because of your strictness, but in the end, we realized that everything you did was for our own good. And now we clearly see how helpful it has been, especially during our FS defense and mock interview, where many of us earned high scores and received good comments because we applied the things you taught us.

As the class mayor, I was scared at first because of your strong aura. I thought you were strict and unapproachable, but I was wrong. It turns out you are someone who gives guidance and genuine support.

And I'm so grateful kaayo ko sa imo ma'am because, og dili tungod sa imo wala na approve among product which is the GELATIN ART CAKE where imo ming gi save toward ma'am bett and ma'am pacana, where you told them how unique and feasible our product is and that moment ma'am saviour na kay ka namo kay nawadan namig pagasa ato, You might not remember that day, but kami never namo to malimtan🥹

Ma'am, you may not always see it, but we want you to know this from our hearts: we love you so much. Thank you for believing in us, pushing us, and shaping us into better individuals as we prepare for the real world. Your impact will stay with us forever.`;

  const createHeart = (index) => {
    const heart = {
      id: Date.now() + index,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      size: Math.random() * 20 + 15,
    };
    return heart;
  };

  const handleButtonClick = () => {
    console.log('Button clicked - showing content and hearts');
    
    // Create multiple hearts
    const newHearts = Array.from({ length: 15 }, (_, i) => createHeart(i));
    setHearts(newHearts);
    
    // Show content after a brief delay for hearts animation
    setTimeout(() => {
      setShowContent(true);
    }, 800);
    
    // Clear hearts after animation
    setTimeout(() => {
      setHearts([]);
    }, 3000);
  };

  const handleClose = () => {
    console.log('Closing content');
    setShowContent(false);
    setCurrentImageIndex(0);
  };

  const handleNextImage = () => {
    console.log('Next image clicked');
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrevImage = () => {
    console.log('Previous image clicked');
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleDotClick = (index) => {
    console.log('Dot clicked, index:', index);
    setCurrentImageIndex(index);
  };

  const handleImageClick = (index) => {
    console.log('Image clicked, enlarging:', index);
    setEnlargedImage(index);
  };

  const handleCloseEnlarged = () => {
    console.log('Closing enlarged image');
    setEnlargedImage(null);
  };

  // Auto-play carousel every 2 seconds
  useEffect(() => {
    if (!showContent) return;

    console.log('Starting auto-play carousel');
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        console.log('Auto-advancing to image:', nextIndex + 1);
        return nextIndex;
      });
    }, 2000); // 2 seconds

    return () => {
      console.log('Clearing auto-play interval');
      clearInterval(interval);
    };
  }, [showContent, images.length]);

  return (
    <div className="App">
      {/* Hearts Animation */}
      {hearts.length > 0 && (
        <div className="hearts-container">
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="floating-heart"
              style={{
                left: `${heart.left}%`,
                animationDelay: `${heart.delay}s`,
                fontSize: `${heart.size}px`,
              }}
            >
              ❤️
            </div>
          ))}
        </div>
      )}
      
      {!showContent ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1 className="landing-title">A Special Message</h1>
            <p className="landing-subtitle">For Our Beloved Instructor</p>
            <button className="reveal-button" onClick={handleButtonClick}>
              <span className="button-text">Open Letter</span>
              <span className="button-icon">💌</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="content-container">
          <div className="content-hearts-background">
            {Array.from({ length: 60 }, (_, i) => {
              const heartTypes = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞', '💟'];
              return (
                <span key={i} className="content-bg-heart">
                  {heartTypes[i % heartTypes.length]}
                </span>
              );
            })}
          </div>
          
          <button className="close-button" onClick={handleClose}>
            ✕
          </button>
          
          <div className="header-section">
            <h1 className="main-title">A Letter of Gratitude</h1>
            <p className="subtitle">From Daniela Batuto</p>
          </div>

          <div className="carousel-container">
            <button 
              className="carousel-button carousel-button-prev" 
              onClick={handlePrevImage}
              aria-label="Previous image"
            >
              ‹
            </button>
            
            <div className="carousel-wrapper">
              <div 
                className="carousel-slider"
                style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
              >
                {images.map((img, index) => (
                  <div key={index} className="carousel-slide">
                    <img 
                      src={img} 
                      alt={`Memory ${index + 1}`}
                      className="carousel-image"
                      loading="lazy"
                      onClick={() => handleImageClick(index)}
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              className="carousel-button carousel-button-next" 
              onClick={handleNextImage}
              aria-label="Next image"
            >
              ›
            </button>
            
            <div className="carousel-dots">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => handleDotClick(index)}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="message-container">
            {/* Left vine border */}
            <div className="vine-border vine-left">
              <svg viewBox="0 0 50 800" preserveAspectRatio="none" className="vine-svg">
                {/* Main vine stem */}
                <path d="M 25 0 Q 20 50 25 100 Q 30 150 25 200 Q 20 250 25 300 Q 30 350 25 400 Q 20 450 25 500 Q 30 550 25 600 Q 20 650 25 700 Q 30 750 25 800" 
                      stroke="#2e7d32" strokeWidth="4" fill="none" strokeLinecap="round"/>
                
                {/* Branch 1 */}
                <path d="M 25 80 Q 10 90 8 110 Q 10 130 25 140" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 8 110 Q 5 125 8 140" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 2 */}
                <path d="M 25 150 Q 35 160 38 180 Q 35 200 25 210" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 38 180 Q 42 195 38 210" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 3 */}
                <path d="M 25 220 Q 15 240 12 260 Q 15 280 25 300" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 12 260 Q 8 275 12 290" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 4 */}
                <path d="M 25 320 Q 35 340 38 360 Q 35 380 25 400" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 38 360 Q 42 375 38 390" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 5 */}
                <path d="M 25 420 Q 10 440 8 460 Q 10 480 25 500" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 8 460 Q 5 475 8 490" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 6 */}
                <path d="M 25 520 Q 35 540 38 560 Q 35 580 25 600" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 38 560 Q 42 575 38 590" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 7 */}
                <path d="M 25 620 Q 15 640 12 660 Q 15 680 25 700" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 12 660 Q 8 675 12 690" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Leaves */}
                <ellipse cx="12" cy="110" rx="8" ry="15" fill="#4caf50" transform="rotate(-45 12 110)"/>
                <ellipse cx="38" cy="180" rx="8" ry="15" fill="#4caf50" transform="rotate(45 38 180)"/>
                <ellipse cx="20" cy="250" rx="8" ry="15" fill="#4caf50" transform="rotate(-30 20 250)"/>
                <ellipse cx="12" cy="260" rx="7" ry="13" fill="#66bb6a" transform="rotate(-60 12 260)"/>
                <ellipse cx="38" cy="360" rx="8" ry="15" fill="#4caf50" transform="rotate(45 38 360)"/>
                <ellipse cx="12" cy="460" rx="8" ry="15" fill="#4caf50" transform="rotate(-45 12 460)"/>
                <ellipse cx="38" cy="560" rx="8" ry="15" fill="#4caf50" transform="rotate(45 38 560)"/>
                <ellipse cx="12" cy="660" rx="8" ry="15" fill="#4caf50" transform="rotate(-45 12 660)"/>
                
                {/* Flowers with red petals and white core - 5 petals */}
                <g className="flower" transform="translate(25, 100)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
                
                <g className="flower" transform="translate(38, 360)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
                
                <g className="flower" transform="translate(8, 460)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
                
                <g className="flower" transform="translate(38, 560)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
              </svg>
            </div>
            
            {/* Right vine border */}
            <div className="vine-border vine-right">
              <svg viewBox="0 0 50 800" preserveAspectRatio="none" className="vine-svg">
                {/* Main vine stem */}
                <path d="M 25 0 Q 30 50 25 100 Q 20 150 25 200 Q 30 250 25 300 Q 20 350 25 400 Q 30 450 25 500 Q 20 550 25 600 Q 30 650 25 700 Q 20 750 25 800" 
                      stroke="#2e7d32" strokeWidth="4" fill="none" strokeLinecap="round"/>
                
                {/* Branch 1 */}
                <path d="M 25 80 Q 40 90 42 110 Q 40 130 25 140" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 42 110 Q 45 125 42 140" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 2 */}
                <path d="M 25 150 Q 15 160 12 180 Q 15 200 25 210" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 12 180 Q 8 195 12 210" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 3 */}
                <path d="M 25 220 Q 35 240 38 260 Q 35 280 25 300" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 38 260 Q 42 275 38 290" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 4 */}
                <path d="M 25 320 Q 15 340 12 360 Q 15 380 25 400" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 12 360 Q 8 375 12 390" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 5 */}
                <path d="M 25 420 Q 40 440 42 460 Q 40 480 25 500" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 42 460 Q 45 475 42 490" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 6 */}
                <path d="M 25 520 Q 15 540 12 560 Q 15 580 25 600" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 12 560 Q 8 575 12 590" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Branch 7 */}
                <path d="M 25 620 Q 35 640 38 660 Q 35 680 25 700" 
                      stroke="#4caf50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M 38 660 Q 42 675 38 690" 
                      stroke="#66bb6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Leaves */}
                <ellipse cx="42" cy="110" rx="8" ry="15" fill="#4caf50" transform="rotate(45 42 110)"/>
                <ellipse cx="12" cy="180" rx="8" ry="15" fill="#4caf50" transform="rotate(-45 12 180)"/>
                <ellipse cx="30" cy="250" rx="8" ry="15" fill="#4caf50" transform="rotate(30 30 250)"/>
                <ellipse cx="38" cy="260" rx="7" ry="13" fill="#66bb6a" transform="rotate(60 38 260)"/>
                <ellipse cx="12" cy="360" rx="8" ry="15" fill="#4caf50" transform="rotate(-45 12 360)"/>
                <ellipse cx="42" cy="460" rx="8" ry="15" fill="#4caf50" transform="rotate(45 42 460)"/>
                <ellipse cx="12" cy="560" rx="8" ry="15" fill="#4caf50" transform="rotate(-45 12 560)"/>
                <ellipse cx="38" cy="660" rx="8" ry="15" fill="#4caf50" transform="rotate(45 38 660)"/>
                
                {/* Flowers with red petals and white core - 5 petals */}
                <g className="flower" transform="translate(25, 100)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
                
                <g className="flower" transform="translate(12, 360)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
                
                <g className="flower" transform="translate(42, 460)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
                
                <g className="flower" transform="translate(12, 560)">
                  <path d="M 0 0 Q -3 -12 0 -15 Q 3 -12 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 8 -5 12 2 Q 8 5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q 5 8 0 12 Q -5 8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -8 5 -12 -2 Q -8 -5 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <path d="M 0 0 Q -5 -8 0 -12 Q 5 -8 0 0" fill="#e91e63" stroke="#c2185b" strokeWidth="0.6"/>
                  <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#c2185b" strokeWidth="0.4"/>
                </g>
              </svg>
            </div>
            
            <div className="message-hearts-background">
              {Array.from({ length: 40 }, (_, i) => {
                const heartTypes = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞', '💟'];
                return (
                  <span key={i} className="bg-heart">
                    {heartTypes[i % heartTypes.length]}
                  </span>
                );
              })}
            </div>
            <div className="message-content">
              {message.split('\n\n').map((paragraph, index) => (
                <p key={index} className="message-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="signature">
              <p className="signature-text">With Love and Gratitude,</p>
              <p className="signature-name">Daniela Batuto</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Enlarged Image Modal */}
      {enlargedImage !== null && (
        <div className="image-modal" onClick={handleCloseEnlarged}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="image-modal-close" onClick={handleCloseEnlarged}>
              ✕
            </button>
            <img 
              src={images[enlargedImage]} 
              alt={`Memory ${enlargedImage + 1}`}
              className="enlarged-image"
            />
            <div className="image-modal-nav">
              <button 
                className="image-modal-prev" 
                onClick={() => setEnlargedImage((enlargedImage - 1 + images.length) % images.length)}
                aria-label="Previous image"
              >
                ‹
              </button>
              <button 
                className="image-modal-next" 
                onClick={() => setEnlargedImage((enlargedImage + 1) % images.length)}
                aria-label="Next image"
              >
                ›
              </button>
            </div>
            <div className="image-modal-counter">
              {enlargedImage + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
