import React from 'react';
import './styles/main.css'; 
import './styles/variables.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import UseCases from './components/UseCases';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <UseCases />
        <Team />
      </main>
      <Footer />
    </div>
  );
}

export default App;
