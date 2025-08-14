import React from 'react';
import '../styles/main.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>О проекте</h2>
        <p>Как это работает?</p>
          <div className="about-content">
            <ul>
              <li>Токен обменивается сигналами через экран, проверяет мобильное устройство и передаёт код доступа менеджеру паролей</li>
              <li>Подтверждает личность и транзакции в смартфоне и планшете</li>
              <li>Посторонним недоступны сохраненные пароли, ключи, файлы</li>
              <li>Работает без NFC, USB, Bluetooth</li>
              <li>Код можно менять</li>
              <li>Сигнал нельзя перехватить</li>
            </ul>
            <img src='img_about.png' alt="Схема работы токена" className="about-image" />
          </div>
      </div>
    </section>
  );
}

export default About;
