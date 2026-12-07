
function generatePassword() {
  const passwordLength = Number(document.getElementById(`inputbox`).value);
  const includeUpperCase = document.getElementById(`upperCase`).checked;
  const includeLowerCase = document.getElementById(`lowerCase`).checked;
  const includeSymbols = document.getElementById(`symbols`).checked;
  const includeNumbers = document.getElementById(`numbers`).checked;
  const answer = document.getElementById(`answer`);


  const upperCaseChars = "ABCDEFGHIJKLMNOPQWRSTUVWXYZ";
  const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
  const symbolChars = "!@£$%^&*()_+";
  const numberChars = "0123456789";

  let password = "";
  let allowedChars = "";

  allowedChars += includeUpperCase ? upperCaseChars : "";
  allowedChars += includeLowerCase ? lowerCaseChars : "";
  allowedChars += includeSymbols ? symbolChars : "";
  allowedChars += includeNumbers ? numberChars : "";


  if (allowedChars.length === 0) {
    return "You must at least select one character sets";
  }

  for (let i = 0; i < passwordLength; i++) {

    const randomIndex = Math.floor(Math.random() * allowedChars.length)
    password += allowedChars[randomIndex];


  }


  answer.innerHTML = password;


}



