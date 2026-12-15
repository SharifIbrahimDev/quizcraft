import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App.jsx";

function renderApp(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("QuizCraft", () => {
  it("shows loading and filters quizzes by title, category, or description", async () => {
    const user = userEvent.setup();
    renderApp("/quizzes");

    expect(screen.getByText(/loading quizzes/i)).toBeInTheDocument();
    await screen.findByRole("heading", { name: "JavaScript Essentials" });
    await user.type(screen.getByRole("searchbox", { name: /search quizzes/i }), "physical world");

    expect(screen.getByRole("heading", { name: "General Science" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "JavaScript Essentials" })).not.toBeInTheDocument();
  });

  it("shows a useful empty state when no quiz matches", async () => {
    const user = userEvent.setup();
    renderApp("/quizzes");
    const search = screen.getByRole("searchbox", { name: /search quizzes/i });
    await user.type(search, "no-such-topic");

    expect(await screen.findByText(/no quizzes match/i)).toBeInTheDocument();
  });

  it("completes a quiz, calculates the score, and persists the result", async () => {
    const user = userEvent.setup();
    renderApp("/quiz/javascript");

    await user.click(screen.getByRole("radio", { name: "let" }));
    await user.click(screen.getByRole("button", { name: /next question/i }));
    await user.click(screen.getByRole("radio", { name: "A new array" }));
    await user.click(screen.getByRole("button", { name: /next question/i }));
    await user.click(screen.getByRole("radio", { name: "===" }));
    await user.click(screen.getByRole("button", { name: /finish quiz/i }));

    expect(await screen.findByRole("heading", { name: "Quiz results" })).toBeInTheDocument();
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem("quizcraft-results"))).toHaveLength(1);
    });
  });

  it("calculates incorrect answers accurately", async () => {
    const user = userEvent.setup();
    renderApp("/quiz/science");

    await user.click(screen.getByRole("radio", { name: "Venus" }));
    await user.click(screen.getByRole("button", { name: /next question/i }));
    await user.click(screen.getByRole("radio", { name: "Oxygen" }));
    await user.click(screen.getByRole("button", { name: /finish quiz/i }));

    expect(await screen.findByText("0 / 2")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("quizcraft-results"))[0].score).toBe(0);
  });

  it("clears saved result history", async () => {
    const user = userEvent.setup();
    localStorage.setItem("quizcraft-results", JSON.stringify([{
      id: "saved-1", quizTitle: "JavaScript Essentials", score: 2, total: 3,
      date: "2026-12-15T10:00:00.000Z",
    }]));
    renderApp("/results");

    expect(screen.getByText(/saved attempts/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /clear history/i }));

    expect(screen.getByRole("heading", { name: /no saved results yet/i })).toBeInTheDocument();
    expect(localStorage.getItem("quizcraft-results")).toBeNull();
  });

  it("handles malformed saved data without crashing", () => {
    localStorage.setItem("quizcraft-results", "{not valid json");
    renderApp("/results");

    expect(screen.getByRole("heading", { name: "Quiz results" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /no saved results yet/i })).toBeInTheDocument();
  });

  it("validates feedback and clearly explains that the demo does not submit it", async () => {
    const user = userEvent.setup();
    renderApp("/about");

    await user.click(screen.getByRole("button", { name: /validate feedback/i }));
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Name"), "Amina");
    await user.type(screen.getByLabelText("Email"), "amina@example.com");
    await user.type(screen.getByLabelText("Message"), "The quizzes are very helpful.");
    await user.click(screen.getByRole("button", { name: /validate feedback/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/does not submit messages to a server/i);
  });

  it("shows an error for an unknown quiz", () => {
    renderApp("/quiz/not-a-real-quiz");
    expect(screen.getByRole("alert")).toHaveTextContent(/could not be found/i);
  });
});
