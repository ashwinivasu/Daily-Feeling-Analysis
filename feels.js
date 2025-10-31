const historyList = document.getElementById("history");
const clearBtn = document.getElementById("clear");

// Load existing history
let moodHistory = JSON.parse(localStorage.getItem("moods")) || [];

// Display history
function showHistory() {
  historyList.innerHTML = "";
  moodHistory.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.date} → ${item.mood}`;
    historyList.appendChild(li);
  });
}

showHistory();

// Mood selection
document.querySelectorAll(".moods button").forEach(btn => {
  btn.addEventListener("click", () => {
    const selectedMood = btn.dataset.mood;
    
    const entry = {
      date: new Date().toLocaleDateString(),
      mood: selectedMood
    };

    moodHistory.push(entry);
    localStorage.setItem("moods", JSON.stringify(moodHistory));

    showHistory();
  });
});

// Clear history
clearBtn.addEventListener("click", () => {
  localStorage.clear();
  moodHistory = [];
  showHistory();
});
