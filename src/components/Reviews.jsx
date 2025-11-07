// Reviews.js
import React, { useState } from "react";
import { Star, StarHalf } from "lucide-react";
import "./Reviews.css";
import review from "./Review";

const Reviews = () => {
  const [reviews] = useState(review);

  // Function to render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="star full" size={16} />);
    }

    // Half star
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="star half" size={16} />);
    }

    // Empty stars
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="star empty" size={16} />);
    }

    return stars;
  };

  // Calculate average rating
  const averageRating =
    reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  return (
    <div id="Reviews" className="reviews-container">
      <div className="reviews-header">
        <h2>Reviews</h2>
        <div className="average-rating">
          <span className="average-score">{averageRating.toFixed(1)}</span>
          <div className="average-stars">{renderStars(averageRating)}</div>
          <span className="total-reviews">Based on 1.1K reviews</span>
        </div>
      </div>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <div className="reviewer-info">
                <img
                  src={review.image}
                  alt={review.name}
                  className="reviewer-image"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/150?text=User";
                  }}
                />
                <div className="reviewer-details">
                  <h4 className="reviewer-name">{review.name}</h4>
                  <span className="review-date">
                    {new Date(review.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
              <div className="rating-display">
                {renderStars(review.rating)}
                <span className="rating-number">({review.rating})</span>
              </div>
            </div>

            <div className="review-content">
              <p className="review-description">{review.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
