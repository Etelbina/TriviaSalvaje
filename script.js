// Hito 1: JavaScript is intentionally disabled until the HTML is reviewed.
// let user = document.getElementById("name");
// 
// // This variable is responsible to host the score and shoul be only mutated inside the 'buttonQuestion' func
// // and reset animals and plants
// let score = 0;
// 
// let timerToCountDown;
// 
// // Welcome card behavior and send to categories
// function buttonWelcome() {
//   if (user.value.length == 0) {
//     document.getElementById("errorWelcome").className = "error message show";
//     document.getElementById("errorWelcome").innerHTML = "Escribe tu nombre";
//   } else {
//     document.getElementById("messageWelcome").innerHTML =
//       "HOLA " + user.value.toUpperCase() + "<br/>¿Qué jugaremos hoy?";
//     document.getElementById("welcome").className = "hide";
//     document.getElementById("categories").className = "categories card show";
//   }
// }
// 
// // Categories buttons
// function buttonAnimals() {
//   document.getElementById("categories").className = "hide";
//   document.getElementById("first").className = "first card show";
//   setTimer();
// }
// 
// function buttonPlants() {
//   document.getElementById("categories").className = "hide";
//   document.getElementById("firstPlant").className = "first plant card show";
//   setTimer();
// }
// 
// //
// function setTimer() {
//   let countDown = 60;
// 
//   let countToReload = countDown + 5;
// 
//   timerToCountDown = setInterval(function () {
//     countDown--;
//     countToReload--;
// 
//     document.getElementById("timer").innerHTML =
//       "Tiempo restante: " + countDown + " s.";
// 
//     if (countDown < 0) {
//       document.getElementById("timer").innerHTML = "Game over";
//     }
// 
//     if (countToReload < 0) {
//       clearInterval(timerToCountDown);
//       window.location.reload();
//     }
//   }, 1000);
// }
// 
// /**
// This function is responsible for evaluate the answer given, will show and error message
// if the answer is not correct
// 
// @param: radio - The array of radio buttons 
// @param: index - The index in the questions
// @param: answer - The correct answer
// @param: word - The word of that answer
// @param: funct - The func of the button 
// @param: button - The button to show after
// @param: error - The error id
// @param: silhouette - The silohoutte id
// @param: plant - The plant id
// 
// @return: nothing
// */
// function buttonQuestion(
//   radio,
//   index,
//   answer,
//   word,
//   funct,
//   button,
//   error,
//   silhouette,
//   plant
// ) {
//   let radioButtons = document.getElementsByName(radio);
//   // Check if there's is an option checked
//   if (checkedAnswers(radioButtons)) {
//     document.getElementById(error).className = "error hide";
//     // Check if the option is the correct answer
//     if (radioButtons[index].checked) {
//       // Increase the score
//       score++;
//       document.getElementById(answer).innerHTML = "Felicidades. Es correcto";
//     } else {
//       document.getElementById(answer).innerHTML =
//         "¡Incorrecto 😓! La respuesta correcta es " + word;
//     }
//     // Move to next secion logic
//     document.getElementById(funct).className = "button hide";
//     document.getElementById(button).className = "button show";
//     document.getElementById(silhouette).className = "hide";
//     document.getElementById(plant).className = "show";
//   } else {
//     // Showing error message if there's no option checked
//     document.getElementById(error).className = "error show";
//     document.getElementById(error).innerHTML = "Elige una opcion";
//   }
// }
// 
// function buttonNext(sectionToHide, sectionToShow, fullClassName) {
//   document.getElementById(sectionToHide).className = "hide";
//   document.getElementById(sectionToShow).className = fullClassName;
//   // Showing score sections
//   document.getElementById("finalScoreAnimals").innerHTML =
//     "¡¡ " + user.value.toUpperCase() + " !! <br/> Tu puntaje final es " + score;
//   document.getElementById("buttonRestartAnimals").className = "button show";
//   document.getElementById("finalScorePlants").innerHTML =
//     "¡¡ " + user.value.toUpperCase() + " !! <br/> Tu puntaje final es " + score;
//   document.getElementById("buttonRestartPlants").className = "button show";
// }
// 
// function buttonRestartAnimals() {
//   score = 0;
//   resetUIAnimals();
//   resetQuestionsAnimals();
//   clearInterval(timerToCountDown);
//   document.getElementById("timer").innerHTML = "";
// }
// 
// function resetUIAnimals() {
//   document.getElementById("endAnimals").className = "end animals card hide";
//   document.getElementById("welcome").className = "welcome card show";
//   document.getElementById("buttonStart").className = "button hide";
//   document.getElementById("name").value = "";
//   document.getElementById("messageWelcome").innerHTML = "";
// }
// 
// function cleanAnimals(radioButtons, rightAnswer, buttonQuestion, buttonNext) {
//   for (var i = 0; i < 3; i++) {
//     radioButtons[i].checked = false;
//   }
//   console.log(radioButtons);
//   document.getElementById(rightAnswer).innerHTML = "";
//   document.getElementById(buttonQuestion).className = "button show";
//   document.getElementById(buttonNext).className = "button hide";
// }
// 
// function resetQuestionsAnimals() {
//   //animales
//   cleanAnimals(
//     document.getElementsByName("question1"),
//     "rightAnswer1",
//     "buttonQuestion1",
//     "buttonNext1"
//   );
//   cleanAnimals(
//     document.getElementsByName("question2"),
//     "rightAnswer2",
//     "buttonQuestion2",
//     "buttonNext2"
//   );
//   cleanAnimals(
//     document.getElementsByName("question3"),
//     "rightAnswer3",
//     "buttonQuestion3",
//     "buttonNext3"
//   );
// }
// 
// function buttonRestartPlants() {
//   score = 0;
//   resetUIPlants();
//   resetQuestionsPlants();
//   clearInterval(timerToCountDown);
//   document.getElementById("timer").innerHTML = "";
// }
// 
// function resetUIPlants() {
//   document.getElementById("endPlants").className = "end plants card hide";
//   document.getElementById("welcome").className = "welcome card show";
//   document.getElementById("buttonStart").className = "button hide";
//   document.getElementById("name").value = "";
//   document.getElementById("messageWelcome").innerHTML = "";
// }
// 
// function cleanPlants(
//   radioButtons,
//   rightAnswer,
//   buttonQuestion,
//   buttonNext,
//   silhouette,
//   plant
// ) {
//   for (var i = 0; i < 3; i++) {
//     radioButtons[i].checked = false;
//   }
//   document.getElementById(rightAnswer).innerHTML = "";
//   document.getElementById(buttonQuestion).className = "button show";
//   document.getElementById(buttonNext).className = "button hide";
//   document.getElementById(silhouette).className = "show";
//   document.getElementById(plant).className = "hide";
// }
// 
// function resetQuestionsPlants() {
//   //plantas
//   cleanPlants(
//     document.getElementsByName("plantQuestion1"),
//     "rightPlantAnswer1",
//     "buttonPlantQuestion1",
//     "buttonNextPlant1",
//     "silhouette1",
//     "plantImage1"
//   );
//   cleanPlants(
//     document.getElementsByName("plantQuestion2"),
//     "rightPlantAnswer2",
//     "buttonPlantQuestion2",
//     "buttonNextPlant2",
//     "silhouette2",
//     "plantImage2"
//   );
//   cleanPlants(
//     document.getElementsByName("plantQuestion3"),
//     "rightPlantAnswer3",
//     "buttonPlantQuestion3",
//     "buttonNextPlant3",
//     "silhouette3",
//     "plantImage3"
//   );
// }
// 
// /* Show message if any rado button is selected */
// function checkedAnswers(radioButtons) {
//   for (var i = 0; i < 3; i++) {
//     if (radioButtons[i].checked == true) {
//       return true;
//     }
//   }
//   return false;
// }

// Hito 4: load questions from JSON and preserve the existing quiz flow.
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

let correctAnswers = 0;
let incorrectAnswers = 0;
let secondsRemaining = timerLength;
let timerInterval = null;

const questionsPromise = fetch("questionss.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("The questions file could not be loaded.");
    }
    return response.json();
  })
  .catch(function (error) {
    console.error("Could not load questionss.json:", error);
    return null;
  });

function updateTimerDisplay() {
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
