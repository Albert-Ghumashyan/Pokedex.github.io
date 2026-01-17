import React from 'react';
import "../../style/progressBar.scss"

const ReviewsBar = ({score, label}) => {
  const maxScore = 288; // Adjust this based on the maximum possible score
  const totalBlocks = 15; // Total number of blocks
  const filledBlocks = Math.round((score / maxScore) * totalBlocks);

  return (
    <div className="bar-container">
      <div className="bar-wrapper">
        {[...Array(totalBlocks)].map((_, index) => (
          <div
            key={index}
            className={`bar-block ${index < filledBlocks ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="bar-label">{label}</div>
    </div>
  );
};

export default ReviewsBar;