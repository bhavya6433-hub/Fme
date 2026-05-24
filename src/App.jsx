import "./App.css";
import { useState } from "react";

// F.me is a cute emotional wellness app.
// User selects a mood, reads coping tips,
// writes personal progress, and views saved notes.
function App() {
  const [page, setPage] = useState("home");
  const [progressText, setProgressText] = useState("");

  // Saves notes separately for Happy, Sad, and Focus.
  const [savedProgress, setSavedProgress] = useState({
    happy: [],
    sad: [],
    focus: [],
  });

  const moods = {
    happy: {
      title: "HAPPY 😊",
      animal: "🐶",
      quote: "Joy grows when you pause long enough to feel it.",
      heading: "Keep Your Light Glowing",
      question: "What made your heart smile today?",
      placeholder: "Example: I felt happy because I finished something small...",
      className: "happy-page",
      tips: [
        "Write one beautiful thing that happened today.",
        "Send a kind message to someone.",
        "Take a small walk and enjoy the moment.",
      ],
    },

    sad: {
      title: "SAD 😢",
      animal: "🐼",
      quote: "Soft hearts still survive heavy days.",
      heading: "Gentle Healing Steps",
      question: "What do you want to release from your heart?",
      placeholder: "Example: I felt heavy today, but I am trying to be gentle...",
      className: "sad-page",
      tips: [
        "Take slow breaths and relax your shoulders.",
        "Drink water and give yourself a quiet moment.",
        "Write your feelings without judging them.",
      ],
    },

    focus: {
      title: "FOCUS 🎯",
      animal: "🦉",
      quote: "A calm mind can finish what a rushed heart cannot.",
      heading: "Find Your Flow",
      question: "What progress did you make today?",
      placeholder: "Example: I focused for 20 minutes and completed one task...",
      className: "focus-page",
      tips: [
        "Choose only one task to complete.",
        "Set a 25-minute timer.",
        "Keep your phone away until you finish.",
      ],
    },
  };

  // Opens selected mood page and clears typing box.
  function openMood(moodName) {
    setPage(moodName);
    setProgressText("");
  }

  // Saves the written note under the selected mood.
  function saveProgress() {
    if (progressText.trim() === "") return;

    setSavedProgress({
      ...savedProgress,
      [page]: [...savedProgress[page], progressText],
    });

    setProgressText("");
  }

  // Mood result page
  if (page !== "home") {
    const mood = moods[page];

    return (
      <div className={`app ${mood.className}`}>
        <div className="card result-card">
          <div className="animal">{mood.animal}</div>

          <h1>{mood.title}</h1>

          <div className="quote-card">
            <p>“{mood.quote}”</p>
          </div>

          <h2>{mood.heading}</h2>

          {mood.tips.map((tip, index) => (
            <p className="tip" key={index}>
              ✨ {tip}
            </p>
          ))}

          <div className="journal-card">
            <div className="journal-emoji">📝🌷</div>

            <h2>My Progress Note</h2>

            <p className="journal-question">{mood.question}</p>

            <textarea
              value={progressText}
              onChange={(event) => setProgressText(event.target.value)}
              placeholder={mood.placeholder}
            />

            <button className="save-btn" onClick={saveProgress}>
              Save My Progress 💌
            </button>
          </div>

          <div className="saved-list-card">
            <h2>Saved Progress 🌙</h2>

            {savedProgress[page].length === 0 ? (
              <p className="empty-note">
                No progress saved yet. Write your first little note 🌱
              </p>
            ) : (
              savedProgress[page].map((note, index) => (
                <div className="saved-note" key={index}>
                  <p>{note}</p>
                </div>
              ))
            )}
          </div>

          <button className="back-btn" onClick={() => setPage("home")}>
            Back Home
          </button>
        </div>
      </div>
    );
  }

  // Home page
  return (
    <div className="app home-page">
      <div className="card home-card">
        <img src="/logo.png.png" alt="F.me Logo" className="logo" />

        <h1 className="brand">F.me</h1>

        <p className="tagline">Feel me. Reflect. Heal. Grow.</p>

        <button className="happy-btn" onClick={() => openMood("happy")}>
          HAPPY 😊
        </button>

        <button className="sad-btn" onClick={() => openMood("sad")}>
          SAD 😢
        </button>

        <button className="focus-btn" onClick={() => openMood("focus")}>
          FOCUS 🎯
        </button>
      </div>
    </div>
  );
}

export default App;