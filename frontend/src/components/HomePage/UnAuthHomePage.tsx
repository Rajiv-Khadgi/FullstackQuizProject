import React from "react";

function UnAuthHomePage() {
  const PHRASES = [
    "Learn anytime, anywhere!",
    "Create tests with ease!",
    "Instant results for students!",
  ];
  const idx = 0;

  // Inside your component above the return statement
const [typedText, setTypedText] = React.useState('');
const [textIndex, setTextIndex] = React.useState(0);
const [charIndex, setCharIndex] = React.useState(0);

React.useEffect(() => {
  const currentPhrase = PHRASES[textIndex];
  if (charIndex < currentPhrase.length) {
    const timeout = setTimeout(() => {
      setTypedText((prev) => prev + currentPhrase[charIndex]);
      setCharIndex(charIndex + 1);
    }, 100);
    return () => clearTimeout(timeout);
  } else {
    // After full phrase is typed, wait then go to next
    const timeout = setTimeout(() => {
      setTypedText('');
      setCharIndex(0);
      setTextIndex((prev) => (prev + 1) % PHRASES.length);
    }, 2000);
    return () => clearTimeout(timeout);
  }
}, [charIndex, textIndex, PHRASES]);


  const CATEGORIES = [
    { title: "Math", desc: "Algebra, Calculus, and more" },
    { title: "Science", desc: "Physics, Chemistry, Biology" },
    { title: "History", desc: "World and Local History" },
    { title: "Languages", desc: "English, Spanish, French" },
  ];

  const LEADERS = [
    { name: "Alice", score: 150 },
    { name: "Bob", score: 140 },
    { name: "Charlie", score: 130 },
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-background rounded-3xl max-w-7xl mx-auto mt-20 px-6 py-24 md:grid md:grid-cols-2 gap-12 items-center">
  {/* Left Content */}
  <div className="order-2 md:order-1">
    <h1 className="text-5xl font-extrabold text-primary leading-tight">
      Helping professors with online MCQ exams
    </h1>

    <p className="mt-6 text-xl text-gray-600">{PHRASES[idx]}</p>

    <div className="mt-8 flex gap-5">
      <a
        href="#categories"
        className="bg-primary text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-800 transition"
      >
        Get Started
      </a>
      <a
        href="#mission"
        className="border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition"
      >
        Learn More
      </a>
    </div>

    <p className="mt-5 text-sm text-gray-500">
      Resource‑driven tests • Instant results • Remote‑friendly
    </p>
  </div>

  {/* Illustration */}
  {/* Typing Animation Box */}
<div className="order-1 md:order-2 flex justify-center">
  <div className="bg-container rounded-2xl shadow-lg p-6 w-full max-w-md border border-gray-200">
    <label className="block text-sm font-medium text-gray-600 mb-2">Play. Learn. Dominate.</label>
    <div className="bg-white border border-gray-300 rounded-lg px-4 py-3 font-mono text-gray-800 text-lg h-[60px] flex items-center">
      {typedText}
      <span className="animate-pulse ml-1 text-primary">|</span>
    </div>
  </div>
</div>

</section>


      <section id="mission" className="w-full bg-[#e0f9fedb] py-20 px-6 mt-24">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-primary">Why Questo?</h2>

    <p className="mt-6 text-lg text-gray-700 leading-relaxed">
      Questo makes it effortless for professors to build rich, resource-driven MCQ tests,
      while students benefit from real-time feedback and a stress-free exam environment.
    </p>

    <p className="mt-4 text-lg text-gray-700 leading-relaxed">
      Designed with simplicity and impact in mind, Questo blends ease of use with powerful
      features to support digital learning at its best.
    </p>
  </div>
</section>


      {/* CATEGORIES */}
      <section id="categories" className="bg-background rounded-3xl max-w-6xl mx-auto px-6 py-20 mt-24">
  <h3 className="text-3xl font-bold text-primary mb-12 text-center">Explore Quiz Categories</h3>

  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
    {CATEGORIES.map((c) => (
      <a
        key={c.title}
        href="#"
        className="bg-container p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-200 group"
      >
        <div className="text-lg font-semibold text-primary mb-1">{c.title}</div>
        <p className="text-sm text-gray-600">{c.desc}</p>
        <div className="mt-4 text-sm font-semibold text-primary flex items-center gap-2 group-hover:translate-x-1 transition">
          Play →
        </div>
      </a>
    ))}
  </div>
</section>

      {/* LEADERBOARD */}
      <section
        id="leaderboard"
        className="max-w-4xl mx-auto px-6 py-16 mt-20 rounded-2xl shadow-md"
        style={{ backgroundColor: "#fbfbfb" }}
      >
        <h3
          className="text-2xl font-semibold mb-6"
          style={{ color: "#315098" }}
        >
          Top Learners
        </h3>
        <div>
          <ol className="space-y-4">
            {LEADERS.map((l, i) => (
              <li
                key={l.name}
                className="flex items-center justify-between border-b border-gray-200 pb-3"
                style={{ color: "#4b4b5b" }}
              >
                <span className="font-medium">
                  {i + 1}. {l.name}
                </span>
                <span className="font-semibold text-primary">{l.score}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export default UnAuthHomePage;
