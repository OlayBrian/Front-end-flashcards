import { useState } from 'react'
import './App.css'
import Card from './card.jsx'
import background from './assets/React-icon.svg.png'

function App() {
  const flashcards = [
  { title: "HTML", content: "HyperText Markup Language - The skeleton of the web." },
  { title: "CSS", content: "Cascading Style Sheets - The skin and makeup of the web." },
  { title: "React", content: "A JavaScript library for building user interfaces." },
  { title: "State", content: "An object that stores data for a component." }
];
  const [count, setCount] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  
  return (
    <>
      <div className = 'background-image'>
        <img src={background} alt="background" />
      </div>
    
      <div className = 'wrapper'>
        <div className = 'title'>
          <h1>Welcome to my Web Design FlashCard site</h1>
        </div>
        <div className = 'description'>
          <h3>Test your knowledge on Web Deisgn!</h3>
        </div>
        <div className = 'total-card-count'>
          <p>Card {currentIndex + 1 } of {flashcards.length}</p>
        </div>

        <div className = 'card-grid'>
          <Card 
            title={flashcards[currentIndex].title} 
            content={flashcards[currentIndex].content} 
          />
        </div>
        <div className="button-container">
           <button onClick={prevCard}>← Back</button>
           <button onClick={nextCard}>Next →</button>
        </div>
      </div>
    </>
  )
}

export default App
