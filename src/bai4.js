import React, { useState } from "react";

function Post({ text }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div className="border rounded p-4 w-[400px]">
      <p className="mb-2">{text}</p>
      <div className="flex gap-4">
        <button
          className="flex items-center gap-1 border rounded px-2 py-1 hover:bg-gray-100"
          onClick={() => setLikes(likes + 1)}
        >
          👍 <span>{likes}</span>
        </button>
        <button
          className="flex items-center gap-1 border rounded px-2 py-1 hover:bg-gray-100"
          onClick={() => setDislikes(dislikes + 1)}
        >
          👎 <span>{dislikes}</span>
        </button>
      </div>
    </div>
  );
}

export default function LikeDislikePost() {
  const posts = [
    "Học ReactJS có khó không?",
    "Props và State là gì?",
    "Lập trình web có vui không?",
  ];

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h2 className="text-xl font-bold">Bài 4: Like/Dislike Post</h2>
      <div className="flex flex-col gap-4">
        {posts.map((p, i) => (
          <Post key={i} text={p} />
        ))}
      </div>
    </div>
  );
}
