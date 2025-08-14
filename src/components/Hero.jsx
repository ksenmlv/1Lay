import React from 'react';
import '../styles/main.css';

function Hero() {
  // функция для плавного скролла до раздела "О проекте"
  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth'})
  }

  return (
    <section className="hero">
      <div className="container">
        <h1>1LAY</h1>
        <p className="subtitle">
          Безопасное хранение паролей, файлов и подтверждение транзакций без риска перехвата
        </p>
        <div className="token-demo"><img src='/main_token.png' alt='token'/></div>
        <button className="cta-button" onClick={scrollToAbout}>Узнать больше</button>
      </div>
    </section>
  );
}

export default Hero;
