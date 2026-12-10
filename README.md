# Trivia Salvaje

Trivia Salvaje is a category-based trivia game built with vanilla HTML, CSS, and JavaScript.

Players can test their knowledge by answering questions about different topics.

Players enter their name, choose a category, answer a series of timed questions, and see their final score.

## Preview

![Trivia Salvaje preview](./images/preview.png)

### See [Trivia Salvaje](https://etelbina.github.io/TriviaSalvaje/) live.


## Features

- **Welcome Screen:** Enter your name to start the game.
- **Category Selection:** Choose one of two question categories.
- **Interactive Timed Quiz:** Answer 3 questions per category before the time runs out.
- **Instant Feedback:** Each answer reveals the correct option.
- **Visual Reinforcement:** Feedback uses text styling and images to reinforce the correct answer.
- **Results Screen:** View your final score after completing the quiz.
- **Replay:** Start a new game and try another category.

## Technologies Used

- **JavaScript:** Application logic and DOM manipulation.
- **HTML5:** Application structure and semantic markup.
- **CSS3:** Styling and responsive layout.
- **JSON:** Stores quiz questions and category data.

## Prerequisites

- A modern web browser.
- A local development server (such as Live Server for VS Code) to load the JSON data using the Fetch API.

## Installation

1. Clone the repository.
    ```bash
    git clone YOUR_REPOSITORY_URL
    ```
2. Navigate to the project directory.
    ```bash
   cd trivia-salvaje
   ```
3. Open the project folder in Visual Studio Code.
4. Launch the application using Live Server.

## How to Play

1. Open Trivia Salvaje in your browser.
2. Enter your name on the welcome screen.
3. Select a question category.
4. Answer the questions presented in the quiz.
5. Review your final score on the results screen.
6. Play again!

## Project Structure

```text
trivia-salvaje/
├── index.html
├── styles.css
├── script.js
├── questions.json
└── README.md
```

## Project Background

### 2023 — Original Development
Trivia Salvaje was originally developed as part of the pre-admission week process for Laboratoria's coding bootcamp.

This was my first project using JavaScript. Before applying to Laboratoria, I had completed introductory JavaScript courses through OpenClassrooms and Udacity, as well as an HTML and CSS project.

At the time, I had no experience with Git or version control. We worked as a team using Replit and saved the final version on GitHub for the admission interview.

The initial version focused on building the core application:
- HTML structure and CSS styling.
- JavaScript functionality and game logic.

#### What I Practiced
- DOM manipulation and event handling
- Comparing user answers with expected answers
- Managing game state: name, category, current question, and score.
- Implementing a countdown timer.

#### Contributors
- Etelbina Cañedo
- Valeria Díaz

### 2026 — Individual Project Refactoring
The project was revisited as a hands-on learning experience to improve the original application and practice software development practices, including AI-assisted development workflows.

#### What I Practiced
- Separating data (JSON) from logic (JavaScript) and presentation (HTML/CSS)
- Version control and Git workflow.
- Using AI to review code and suggest improvements.

#### Contributors
- Etelbina Cañedo
