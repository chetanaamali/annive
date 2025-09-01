// Simple Quiz Logic
function checkQuiz() {
  const answer = document.getElementById('quiz-answer').value.trim().toLowerCase();
  // Change 'paris' to your actual answer
  if (answer === 'paris') {
    document.getElementById('quiz-feedback').textContent = "Correct! 😊";
  } else {
    document.getElementById('quiz-feedback').textContent = "Try again! 💡";
  }
}

// Open When Letters
const letters = {
  happy: "When you're happy, I hope you remember I'm celebrating with you in spirit! Your joy is my joy. ❤️",
  sad: "When you're sad, know that I'm always here to listen and hold you close, even if only in words. I love you so much.",
  "need-love": "You are loved deeply, more than words can say. Never forget how special you are to me. 💕"
};

function showLetter(key) {
  document.getElementById('open-when-letter').textContent = letters[key] || "No letter yet for this mood!";
}