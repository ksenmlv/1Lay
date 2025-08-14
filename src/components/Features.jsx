import React from 'react';
import '../styles/main.css';

function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <h2>Преимущества</h2>
        <ul>
          <li><b>Безопасность:</b><br/>Защита от мошенничества и перехвата данных.</li>
          <li><b>Универсальность:</b><br/> Подходит для банков, крипты, корпоративных систем.</li>
          <li><b>Удобство:</b><br/> Быстрое подтверждение транзакций.</li>
        </ul>
      </div>
    </section>
  );
}

export default Features;
