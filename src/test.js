import React, { useState } from "react";

export default function QuizApp() {
  const questions = [
    {
      text: "ReactJS dùng để làm gì?",
      options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
      correctAnswer: "Web UI",
    },
    {
      text: "Props trong React là gì?",
      options: ["Trạng thái", "Thuộc tính truyền vào", "API", "CSS"],
      correctAnswer: "Thuộc tính truyền vào",
    },
    {
      text: "State dùng để?",
      options: [
        "Quản lý dữ liệu thay đổi",
        "Định nghĩa component",
        "Kết nối backend",
        "Trang trí UI",
      ],
      correctAnswer: "Quản lý dữ liệu thay đổi",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState(null);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 800);
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <h2 className="text-xl font-bold">Bài 5: Quiz App</h2>
        <p className="text-lg">
          Bạn trả lời đúng {score}/{questions.length} câu.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h2 className="text-xl font-bold">Bài 5: Quiz App</h2>
      <p className="font-medium">{currentQuestion.text}</p>

      <div className="flex gap-2 flex-wrap">
        {currentQuestion.options.map((option, index) => {
          const isCorrect = option === currentQuestion.correctAnswer;
          const isSelected = selected === option;
          return (
            <button
              key={index}
              className={`border rounded px-3 py-1 ${
                selected
                  ? isSelected
                    ? isCorrect
                      ? "bg-green-300"
                      : "bg-red-300"
                    : ""
                  : "hover:bg-gray-100"
              }`}
              onClick={() => handleAnswer(option)}
              disabled={selected !== null}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
