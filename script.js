// Declaracion de todas las constantes traidas desde el DOM usando su ID
const welcomeForm = document.getElementById("welcomeForm");
const nameInput = document.getElementById("name");
const welcomeScreen = document.getElementById("welcome");
const greetingScreen = document.getElementById("greeting");
const greetingMessage = document.getElementById("greetingMessage");
const animalsScreen = document.getElementById("animals");
const plantsScreen = document.getElementById("plants");
const finishScreen = document.getElementById("finish");
const timerDisplay = document.getElementById("timer");
const timerLength = 30;

// declaracion de las variables
let correctAnswers = 0;
let incorrectAnswers = 0;
let secondsRemaining = timerLength;
let timerInterval = null;

/**
 * Esta funcion trae el archivo JSON
 * @param {} - which comes from questionss.json
 */// declaracion de la constante, llamada a la funcion fetch con el parametro del documento json
const questionsPromise = fetch("questionss.json")
// declaracion del metodo then con el callback function con response como parametro
  .then(function (response) { // response es el paquete HTTP
    if (!response.ok) { // si response no tiene la propiedad ok
      // regresa un error personalizado
      throw new Error("The questions file could not be loaded.");
    }
    // si fue ok entonces retorna response
    return response.json(); // aqui se parsea el paquete HTTP a objeto JS
  })
  // aqui se cacha el error
  .catch(function (error) { // esta es la sintaxis del callback de una funcion anonima
    console.error("Could not load questionss.json:", error); // se envia el error a la consola
    return null; // retorna null para que no se rompa
  });

// declaracion de funcion
function updateTimerDisplay() {
  // trae el elemento timerDisplay que fue declarado al inicio con el ID
  // .textContent escribe el texto en el node
  timerDisplay.textContent = "Tiempo restante: " + secondsRemaining + " s.";
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function resetTimer() {
  stopTimer();
  secondsRemaining = timerLength;
  timerDisplay.textContent = "";
}

function startTimer() {
  resetTimer();
  updateTimerDisplay();

  timerInterval = setInterval(function () {
    secondsRemaining--;
    updateTimerDisplay();

    if (secondsRemaining === 0) {
      stopTimer();
      showResults();
    }
  }, 1000);
}

nameInput.addEventListener("input", function () {
  nameInput.setCustomValidity("");
});

welcomeForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const playerName = nameInput.value.trim();

  if (playerName === "") {
    nameInput.value = "";
    nameInput.setCustomValidity("Ingresa un nombre válido.");
    nameInput.reportValidity();
    return;
  }

  nameInput.setCustomValidity("");
  greetingMessage.textContent = "¡Hola, " + playerName + "!";
  welcomeScreen.hidden = true;
  greetingScreen.hidden = false;
});

document.getElementById("buttonAnimals").addEventListener("click", function () {
  startCategory("animals");
});

document.getElementById("buttonPlants").addEventListener("click", function () {
  startCategory("plants");
});

function startCategory(categoryId) {
  questionsPromise.then(function (data) {
    const category = data
      ? data.categories.find(function (item) {
          return item.id === categoryId;
        })
      : null;
    const categoryScreen = document.getElementById(categoryId);

    if (!category || category.questions.length === 0) {
      greetingMessage.textContent = "No se pudieron cargar las preguntas.";
      return;
    }

    renderCategory(category, categoryScreen);
    greetingScreen.hidden = true;
    categoryScreen.hidden = false;
    startTimer();
  });
}

function renderCategory(category, categoryScreen) {
  categoryScreen.replaceChildren();
  const questionStyles = ["first", "second", "third"];

  category.questions.forEach(function (question, questionIndex) {
    const questionCard = document.createElement("section");
    questionCard.id = category.id + "-question-" + question.number;
    questionCard.classList.add(
      questionStyles[questionIndex % questionStyles.length],
      "card"
    );
    questionCard.hidden = questionIndex !== 0;

    if (category.id === "plants") {
      questionCard.classList.add("plant");
    }

    const heading = document.createElement("h2");
    heading.textContent = question.number + ". " + question.text;
    questionCard.appendChild(heading);

    let silhouette = null;
    if (question.images.beforeAnswer) {
      silhouette = createQuestionImage(
        question.images.beforeAnswer,
        "silhouette"
      );
      questionCard.appendChild(silhouette);
    }

    let revealedImage = null;
    if (question.images.afterAnswer) {
      revealedImage = createQuestionImage(
        question.images.afterAnswer,
        "revealedImage"
      );
      revealedImage.hidden = true;
      questionCard.appendChild(revealedImage);
    }

    const form = createQuestionForm(
      category,
      question,
      questionCard,
      questionIndex,
      categoryScreen,
      revealedImage,
      silhouette
    );
    questionCard.appendChild(form);
    categoryScreen.appendChild(questionCard);
  });
}

function createQuestionImage(imageData, className) {
  const image = document.createElement("img");
  image.src = imageData.src;
  image.alt = imageData.alt;
  image.classList.add(className);
  return image;
}

function createQuestionForm(
  category,
  question,
  questionCard,
  questionIndex,
  categoryScreen,
  revealedImage,
  silhouette
) {
  const form = document.createElement("form");
  form.id = category.id + "-question-form-" + question.number;
  form.classList.add("questionForm");

  question.options.forEach(function (option, optionIndex) {
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.id =
      category.id + "-answer-" + question.number + "-" + (optionIndex + 1);
    radio.name = category.id + "-question-" + question.number;
    radio.value = option.value;
    radio.required = optionIndex === 0;

    const label = document.createElement("label");
    label.htmlFor = radio.id;
    label.classList.add("answer");
    label.textContent = option.text;

    form.append(radio, label, document.createElement("br"));
  });

  const feedback = document.createElement("p");
  feedback.id = category.id + "-feedback-" + question.number;
  feedback.classList.add("message");
  feedback.setAttribute("aria-live", "polite");
  feedback.hidden = true;
  form.appendChild(feedback);

  const button = document.createElement("button");
  button.type = "submit";
  button.classList.add("button");
  button.textContent = "Enviar";
  form.appendChild(button);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (form.dataset.answered === "true") {
      questionCard.hidden = true;

      if (questionIndex === category.questions.length - 1) {
        resetTimer();
        showResults();
      } else {
        categoryScreen.children[questionIndex + 1].hidden = false;
      }
      return;
    }

    const selectedAnswer = form.querySelector('input[type="radio"]:checked');
    const correctOption = question.options.find(function (option) {
      return option.value === question.correctAnswer;
    });
    const correctInput = Array.from(
      form.querySelectorAll('input[type="radio"]')
    ).find(function (input) {
      return input.value === question.correctAnswer;
    });
    const correctLabel = Array.from(form.querySelectorAll("label")).find(
      function (item) {
        return item.htmlFor === correctInput.id;
      }
    );
    const selectedLabel = Array.from(form.querySelectorAll("label")).find(
      function (item) {
        return item.htmlFor === selectedAnswer.id;
      }
    );
    const isCorrect = selectedAnswer.value === question.correctAnswer;

    correctLabel.classList.add("correct-answer");
    const boldAnswer = document.createElement("strong");
    boldAnswer.textContent = correctOption.text;
    correctLabel.replaceChildren(boldAnswer);

    if (!isCorrect) {
      selectedLabel.classList.add("incorrect-answer");
      const crossedAnswer = document.createElement("del");
      crossedAnswer.textContent = selectedLabel.textContent;
      selectedLabel.replaceChildren(crossedAnswer);
      incorrectAnswers++;
    } else {
      correctAnswers++;
    }

    feedback.textContent =
      (isCorrect ? "Correcto. " : "Incorrecto. ") +
      "La respuesta correcta es: " +
      correctOption.text;
    feedback.hidden = false;

    if (revealedImage) {
      revealedImage.hidden = false;
    }
    if (silhouette) {
      silhouette.hidden = true;
    }

    const isLastQuestion = questionIndex === category.questions.length - 1;
    button.textContent = isLastQuestion ? "Ver puntaje" : "Siguiente";
    form.dataset.answered = "true";

    if (isLastQuestion) {
      stopTimer();
    }
  });

  return form;
}

function showResults() {
  animalsScreen.hidden = true;
  plantsScreen.hidden = true;
  finishScreen.hidden = false;
  document.getElementById("correctCount").textContent = correctAnswers;
  document.getElementById("incorrectCount").textContent = incorrectAnswers;
  document.getElementById("correctLabel").textContent =
    correctAnswers === 1 ? "Correcta" : "Correctas";
  document.getElementById("incorrectLabel").textContent =
    incorrectAnswers === 1 ? "Incorrecta" : "Incorrectas";
  document.getElementById("playerName").textContent =
    "¡" + nameInput.value.trim().toUpperCase() + "!";
  document.getElementById("totalScore").textContent = correctAnswers;
}

document.getElementById("buttonRestart").addEventListener("click", function () {
  resetTimer();
  correctAnswers = 0;
  incorrectAnswers = 0;
  animalsScreen.replaceChildren();
  plantsScreen.replaceChildren();
  animalsScreen.hidden = true;
  plantsScreen.hidden = true;
  finishScreen.hidden = true;
  greetingScreen.hidden = true;
  welcomeScreen.hidden = false;
  greetingMessage.textContent = "";
  nameInput.value = "";
  nameInput.setCustomValidity("");
  nameInput.focus();
});
