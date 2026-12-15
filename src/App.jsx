import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { quizzes } from "./data.js";

const RESULTS_KEY = "quizcraft-results";
const MAX_RESULTS = 20;

function readResults() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(RESULTS_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.quizTitle === "string" &&
      Number.isFinite(item.score) &&
      Number.isFinite(item.total) &&
      item.total > 0 &&
      item.score >= 0 &&
      item.score <= item.total &&
      typeof item.date === "string",
    ).slice(0, MAX_RESULTS);
  } catch {
    return [];
  }
}

function saveResult(result) {
  try {
    window.localStorage.setItem(RESULTS_KEY, JSON.stringify([result, ...readResults()].slice(0, MAX_RESULTS)));
    return true;
  } catch {
    return false;
  }
}

function Layout({ children }) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" to="/" aria-label="QuizCraft home">
            <span className="brand-mark" aria-hidden="true">Q</span>
            QuizCraft
          </Link>
          <nav aria-label="Primary navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/quizzes">Quizzes</NavLink>
            <NavLink to="/results">Results</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer>
        <div className="container footer-inner">
          <p>QuizCraft — Learn one answer at a time.</p>
          <p>Built with React and Vite</p>
        </div>
      </footer>
    </div>
  );
}

function HomePage() {
  return (
    <Layout>
      <section className="hero container">
        <div>
          <p className="eyebrow">Quick learning challenges</p>
          <h1>Knowledge gets stronger with practice.</h1>
          <p className="hero-copy">Choose a quiz, test what you know, and keep track of every result.</p>
          <Link className="primary-button" to="/quizzes">Browse quizzes</Link>
        </div>
        <div className="hero-card" aria-label={`${quizzes.length} quizzes available`}>
          <strong>{quizzes.length}</strong>
          <span>ready-to-play quizzes</span>
        </div>
      </section>
      <section className="container featured" aria-labelledby="featured-heading">
        <p className="eyebrow">Start learning</p>
        <h2 id="featured-heading">Explore quiz topics</h2>
        <div className="card-grid">
          {quizzes.map((quiz) => (
            <article className="topic-card" key={quiz.id}>
              <p className="card-category">{quiz.category}</p>
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <Link to={`/quiz/${quiz.id}`}>Start quiz <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function QuizListPage() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 250);
    return () => window.clearTimeout(timer);
  }, []);

  const matches = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return quizzes;
    return quizzes.filter((quiz) =>
      `${quiz.title} ${quiz.category} ${quiz.description}`.toLowerCase().includes(term),
    );
  }, [search]);

  return (
    <Layout>
      <section className="container page-section">
        <p className="eyebrow">Quiz library</p>
        <h1>Find a challenge</h1>
        <div className="search-form" role="search">
          <label htmlFor="quiz-search">Search quizzes</label>
          <input id="quiz-search" type="search" value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title, topic or description" />
        </div>
        {loading ? (
          <p className="status" role="status">Loading quizzes…</p>
        ) : matches.length === 0 ? (
          <p className="empty-state" role="status">No quizzes match “{search}”. Try another keyword.</p>
        ) : (
          <div className="card-grid quiz-grid">
            {matches.map((quiz) => (
              <article className="topic-card" key={quiz.id}>
                <p className="card-category">{quiz.category}</p>
                <h2>{quiz.title}</h2>
                <p>{quiz.description}</p>
                <p className="question-count">{quiz.questions.length} questions</p>
                <Link className="secondary-button" to={`/quiz/${quiz.id}`}>Take quiz</Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}

function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const quiz = quizzes.find((item) => item.id === id);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    setIndex(0);
    setAnswers([]);
    setSelected("");
  }, [id]);

  if (!quiz) {
    return (
      <Layout>
        <section className="container page-section">
          <p role="alert" className="error-state">This quiz could not be found.</p>
          <Link to="/quizzes">Back to quizzes</Link>
        </section>
      </Layout>
    );
  }

  const question = quiz.questions[index];

  function submitAnswer(event) {
    event.preventDefault();
    if (!selected) return;

    const nextAnswers = [...answers, selected];
    if (index === quiz.questions.length - 1) {
      const score = nextAnswers.reduce((total, answer, answerIndex) =>
        total + Number(answer === quiz.questions[answerIndex].answer), 0);
      const result = {
        id: `${quiz.id}-${Date.now()}`,
        quizTitle: quiz.title,
        score,
        total: quiz.questions.length,
        date: new Date().toISOString(),
      };
      const saved = saveResult(result);
      navigate("/results", { state: { latest: result, saved } });
      return;
    }

    setAnswers(nextAnswers);
    setIndex((current) => current + 1);
    setSelected("");
  }

  return (
    <Layout>
      <section className="container quiz-page">
        <div className="quiz-progress">
          <p>{quiz.category}</p>
          <p>Question {index + 1} of {quiz.questions.length}</p>
        </div>
        <progress aria-label="Quiz progress" value={index + 1} max={quiz.questions.length}>
          {index + 1} of {quiz.questions.length}
        </progress>
        <form className="question-card" onSubmit={submitAnswer}>
          <h1>{question.question}</h1>
          <fieldset>
            <legend>Choose one answer</legend>
            {question.options.map((option) => (
              <label className={`answer-option ${selected === option ? "selected" : ""}`} key={option}>
                <input type="radio" name="answer" value={option} checked={selected === option}
                  onChange={(event) => setSelected(event.target.value)} />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
          <button className="primary-button" type="submit" disabled={!selected}>
            {index === quiz.questions.length - 1 ? "Finish quiz" : "Next question"}
          </button>
        </form>
      </section>
    </Layout>
  );
}

function ResultsPage() {
  const location = useLocation();
  const [results, setResults] = useState(readResults);
  const latest = location.state?.latest;

  function clearResults() {
    try {
      window.localStorage.removeItem(RESULTS_KEY);
    } finally {
      setResults([]);
    }
  }

  const average = useMemo(() => {
    if (!results.length) return 0;
    return Math.round(results.reduce((sum, result) =>
      sum + (result.score / result.total) * 100, 0,
    ) / results.length);
  }, [results]);

  return (
    <Layout>
      <section className="container page-section">
        <p className="eyebrow">Your progress</p>
        <h1>Quiz results</h1>
        {latest && (
          <div className="latest-result" role="status">
            <p className="eyebrow">Latest attempt</p>
            <h2>{latest.quizTitle}</h2>
            <p className="latest-score">{latest.score} / {latest.total}</p>
            <p>{Math.round((latest.score / latest.total) * 100)}% score</p>
            {!location.state?.saved && <p className="field-error">This result could not be saved in this browser. You can still view this score now.</p>}
          </div>
        )}
        {results.length === 0 ? (
          <div className="empty-state">
            <h2>No saved results yet</h2>
            <p>Complete a quiz to build your practice history.</p>
            <Link className="secondary-button" to="/quizzes">Choose a quiz</Link>
          </div>
        ) : (
          <>
            <div className="stats-row" aria-label="Result summary">
              <article><strong>{results.length}</strong><span>saved attempts</span></article>
              <article><strong>{average}%</strong><span>average score</span></article>
            </div>
            <div className="results-list">
              {results.map((result) => (
                <article key={result.id}>
                  <div>
                    <h2>{result.quizTitle}</h2>
                    <p>{Number.isNaN(Date.parse(result.date)) ? "Date unavailable" : new Date(result.date).toLocaleDateString()}</p>
                  </div>
                  <strong>{result.score}/{result.total} ({Math.round((result.score / result.total) * 100)}%)</strong>
                </article>
              ))}
            </div>
            <button className="text-button" type="button" onClick={clearResults}>Clear history</button>
          </>
        )}
      </section>
    </Layout>
  );
}

function AboutPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (message.trim().length < 10) nextErrors.message = "Write at least 10 characters.";
    setErrors(nextErrors);
    setValidated(Object.keys(nextErrors).length === 0);
  }

  return (
    <Layout>
      <section className="container about-layout">
        <div>
          <p className="eyebrow">About QuizCraft</p>
          <h1>A simple study companion.</h1>
          <p>QuizCraft makes short practice sessions accessible for students and curious learners. It works without an account and keeps recent results in your browser.</p>
          <p className="privacy-note">Your quiz history is stored locally in this browser. It is not synced to an account or server.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2>Send feedback</h2>
          <p className="form-note">Demo form: your entries are validated in this browser but are not sent or stored.</p>
          {validated ? (
            <p className="success" role="status">Your feedback passed the form checks. This demo does not submit messages to a server.</p>
          ) : (
            <>
              <label htmlFor="feedback-name">Name</label>
              <input id="feedback-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
              {errors.name && <p id="name-error" className="field-error" role="alert">{errors.name}</p>}
              <label htmlFor="feedback-email">Email</label>
              <input id="feedback-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
              {errors.email && <p id="email-error" className="field-error" role="alert">{errors.email}</p>}
              <label htmlFor="feedback-message">Message</label>
              <textarea id="feedback-message" rows="4" value={message} onChange={(event) => setMessage(event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
              {errors.message && <p id="message-error" className="field-error" role="alert">{errors.message}</p>}
              <button className="primary-button" type="submit">Validate feedback</button>
            </>
          )}
        </form>
      </section>
    </Layout>
  );
}

function NotFoundPage() {
  return (
    <Layout>
      <section className="container page-section">
        <p role="alert" className="error-state">Page not found</p>
        <Link to="/">Return home</Link>
      </section>
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/quizzes" element={<QuizListPage />} />
      <Route path="/quiz/:id" element={<QuizPage />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
