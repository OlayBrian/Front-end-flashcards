import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import card from './card.jsx'
import background from './assets/React-icon.svg.png'


const flashcards = [
  { title: "HTML", content: "HyperText Markup Language - The skeleton of the web." },
  { title: "CSS", content: "Cascading Style Sheets - The skin and makeup of the web." },
  { title: "React", content: "A JavaScript library for building user interfaces." },
  { title: "State", content: "An object that stores data for a component." }
];

function App() {
  const [count, setCount] = useState(0)

  // Tracks which card we are on (starts at 0, the first card)
const [currentIndex, setCurrentIndex] = useState(0);

// Logic to go forward
const nextCard = () => {
  if (currentIndex < flashcards.length - 1) {
    setCurrentIndex(currentIndex + 1);
  }
};

// Logic to go backward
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

        </div>
        <div className = 'card-grid'>

        </div>
      </div>

    </>
  )
}

export default App
