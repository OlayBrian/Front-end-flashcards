import React, {useState} from 'react';

import './App.css';

const Card = ({ title, content }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

  return (
    <div className="card" onClick = {handleFlip}>
      <div className="card-content">
        <h2>{isFlipped ? content : title}</h2>
      </div>
    </div>
  );
};

export default Card;