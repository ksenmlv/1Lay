import React from 'react';
import '../styles/main.css';

function UseCases() {
  return (
    <section id="use-cases" className="use-cases">
      <div className="container">
        <h2>Применение</h2>
        <p>Где можно использовать 1LAY?</p>
        <ul>
          <li><b>Банки:</b><br/> Защита от мошенничества при подтверждении платежей.</li>
          <li><b>Криптовалюты:</b><br/> Хранение seed-фраз и закрытых ключей.</li>
          <li><b>Корпоративные системы:</b><br/> Двухсторонняя аутентификация сотрудников.</li>
        </ul>
      </div>
    </section>
  );
}

export default UseCases;
