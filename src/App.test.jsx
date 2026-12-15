import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App.jsx";

function renderApp(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe("QuizCraft", () => {
  it("shows quiz loading then filters the quiz library", async () => {
    const user = userEvent.setup();
    renderApp("/quizzes");

    expect(screen.getByText(/loading quizzes/i)).toBeInTheDocument();
    await screen.findByRole("heading", { name: "JavaScript Essentials" });
    await user.type(screen.getByRole("searchbox", { name: /search quizzes/i }), "science");

    expect(screen.getByRole("heading", { name: "General Science" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "JavaScript Essentials" })).not.toBeInTheDocument();
  });

  it("completes a quiz and saves a result", async () => {
    const user = userEvent.setup();
    renderApp("/quiz/javascript");

    await user.click(screen.getByRole("radio", { name: "let" }));
    await user.click(screen.getByRole("button", { name: /next question/i }));
    await user.click(screen.getByRole("radio", { name: "A new array" }));
    await user.click(screen.getByRole("button", { name: /next question/i }));
    await user.click(screen.getByRole("radio", { name: "===" }));
    await user.click(screen.getByRole("button", { name: /finish quiz/i }));

    expect(await screen.findByRole("heading", { name: "Quiz results" })).toBeInTheDocument();
    expect(screen.getByText("JavaScript Essentials")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("quizcraft-results"))).toHaveLength(1);
  });

  it("validates feedback and shows a success state", async () => {
    const user = userEvent.setup();
    renderApp("/about");

    await user.click(screen.getByRole("button", { name: /send feedback/i }));
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Name"), "Amina");
    await user.type(screen.getByLabelText("Email"), "amina@example.com");
    await user.type(screen.getByLabelText("Message"), "The quizzes are very helpful.");
    await user.click(screen.getByRole("button", { name: /send feedback/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/thank you/i);
  });

  it("shows an error for an unknown quiz", () => {
    renderApp("/quiz/not-a-real-quiz");
    expect(screen.getByRole("alert")).toHaveTextContent(/could not be found/i);
  });
});
