import { useState } from "react";

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  const likeStyle = {
    color: "red",
    cursor: "pointer",
    fontSize: "24px",
  };

  return (
    <p onClick={toggleLike} style={likeStyle}>
      {isLiked ? (
        <i className="fa-solid fa-heart"></i>
      ) : (
        <i className="fa-regular fa-heart"></i>
      )}
    </p>
  );
}


