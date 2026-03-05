import { useState } from "react";

const StarRating = ({ numberOfStars = 5 }) => {
  const [selectedStar, setSelectedStar] = useState(-1);
  const [hoveredStar, setHoveredStar] = useState(-1);

  const handleOnClick = (index) => {
    setSelectedStar(index);
    console.log("Shivam", index);
  };

  const handleonMouseEnter = (index) => {
    setHoveredStar(index);
    console.log("Shivam", index);
  };

  const handleonMouseLeave = () => {
    setHoveredStar(-1);
    console.log("Shivam");
  };

  return (
    <>
      {new Array(numberOfStars).fill(0).map((value, index) => {
        let classes = "";

        if (index <= selectedStar) {
          classes = "gold";
        }

        if (index <= hoveredStar) {
          classes = "blue";
        }

        return (
          <span
            className={classes}
            key={index}
            onClick={() => handleOnClick(index)}
            onMouseEnter={() => handleonMouseEnter(index)}
            onMouseLeave={handleonMouseLeave}
            role="button" //makes the span act like a button for accessibility.
            aria-label={`Rate ${index + 1} stars`} //gives it a descriptive name (what this star means).
          >
            &#9733;
          </span>
        );
      })}
    </>
  );
};

export default StarRating;
