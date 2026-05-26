// 1
const form = document.querySelector("#formEx1");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const login = formData.get("login");
    const rememberCheck = formData.get("rememberme");

    let isRemembered;
    if (rememberCheck) {
        isRemembered = "I remembered you!";
    }
    else {
        isRemembered = "I don't remembered you!";
    }

    const textH4 = document.createElement("h4");
    textH4.textContent = `Hi, ${login}. ${isRemembered}`;
    form.after(textH4);
});

// 2
const form2 = document.querySelector("#formEx2");
form2.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form2);
    const email = formData.get("email");

    const textH4 = document.createElement("h4");
    textH4.textContent = `A confirmation email has been sent to the ${email}!`;
    form2.after(textH4);
});

// 3
const form3 = document.querySelector("#formEx3");
const resultContainer = document.querySelector("#resultContainer");

form3.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form3);


    const fn = formData.get("fn");
    const ln = formData.get("ln");
    const birthday = formData.get("birthday");
    const gender = formData.get("gender");
    const country = formData.get("country");
    const city = formData.get("city");

    const skills = formData.getAll("skills[]");
    const skillsText = skills.join(", ");

    document.getElementById("resFn").textContent = fn;
    document.getElementById("resLn").textContent = ln;
    document.getElementById("resBirthday").textContent = birthday;
    document.getElementById("resGender").textContent = gender;
    document.getElementById("resCountry").textContent = country;
    document.getElementById("resCity").textContent = city;
    document.getElementById("resSkills").textContent = skillsText;

    resultContainer.style.display = "block";      
});

// 4
const form4 = document.querySelector("#formEx4");
const paletteContainer = document.querySelector("#paletteContainer");

form4.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form4);

    const r = formData.get("r");
    const g = formData.get("g");
    const b = formData.get("b");

    const colorCard = document.createElement("div");
    colorCard.classList.add("colorCard");

    const colorBox = document.createElement("div");
    colorBox.classList.add("colorBox");
    colorBox.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    const colorText = document.createElement("div");
    colorText.classList.add("colorText");
    colorText.textContent = `RGB (${r}, ${g}, ${b})`;

    colorCard.append(colorBox);
    colorCard.append(colorText);

    paletteContainer.append(colorCard);
});

// 5
const form5 = document.querySelector("#formEx5");
const questionsList = document.querySelector("#questionsList");

form5.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form5);

    const question = formData.get("question");
    const correct = formData.get("correct");
    const wrong = formData.get("wrong");

    const questionItem = document.createElement("div");
    questionItem.classList.add("questionItem");

    const qTitle = document.createElement("div");
    qTitle.classList.add("qTitle");
    qTitle.textContent = question;

    const qCorrect = document.createElement("div");
    qCorrect.classList.add("qQnswer");
    qCorrect.textContent = `Correct answer: ${correct}`;

    const qWrong = document.createElement("div");
    qWrong.classList.add("qQnswer");
    qWrong.textContent = `Wrong answer: ${wrong}`;

    questionItem.append(qTitle);
    questionItem.append(qCorrect);
    questionItem.append(qWrong);

    questionsList.append(questionItem);
});