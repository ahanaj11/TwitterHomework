// Tweet.tsx
import React, { useState } from 'react';

interface TweetProps {
  id: number;
  username: string;
  content: string;
  likes: number;
  timestamp: string;
}

function Tweet({ id, username, content, likes: initialLikes, timestamp }: TweetProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="tweet">
      <div className="tweet-header">
        <h3>{username}</h3>
        <span className="timestamp">{timestamp}</span>
      </div>
      <p className="tweet-content">{content}</p>
      <div className="tweet-footer">
        <button onClick={handleLike} className="like-button">
          {isLiked ? '❤️' : '🤍'} {likes}
        </button>
      </div>
    </div>
  );
}

export default Tweet;
