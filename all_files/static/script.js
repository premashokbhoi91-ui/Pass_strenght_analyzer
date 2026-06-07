// const pwd = document.getElementById("pwd");

// const bar = document.getElementById("bar");

// const strengthText =
//   document.getElementById("strengthText");

// const entropyText =
//   document.getElementById("entropyText");


// // ======================================
// // SUGGESTION TOGGLE
// // ======================================
// let suggestionsEnabled = false;

// const suggestBtn =
//   document.getElementById("suggestToggleBtn");

// suggestBtn.addEventListener("click", () => {

//   suggestionsEnabled = !suggestionsEnabled;

//   const dropdown =
//     document.getElementById("suggestion-dropdown");

//   // ENABLE
//   if (suggestionsEnabled) {

//     suggestBtn.innerText =
//       "Remove Suggestions";

//     getSuggestions();
//   }

//   // DISABLE
//   else {

//     suggestBtn.innerText =
//       "Get Suggestions";

//     dropdown.style.display = "none";
//   }
// });


// // ======================================
// // PASSWORD ANALYZER
// // ======================================
// pwd.addEventListener("input", () => {

//   let v = pwd.value;

//   let pool = 0;

//   let patterns = 0;

//   // RESET WHEN EMPTY
//   if (v.length === 0) {

//     bar.style.width = "0%";

//     bar.style.background = "#d1d5db";

//     strengthText.innerHTML = "";

//     entropyText.textContent =
//       "Entropy: 0 bits";

//     document.getElementById("len").textContent = "0";

//     document.getElementById("entropy").textContent = "0";

//     document.getElementById("patterns").textContent = "0";

//     document.getElementById("time").textContent = "-";

//     document.getElementById(
//       "suggestion-dropdown"
//     ).style.display = "none";

//     return;
//   }

//   // BAD PATTERN DETECTION
//   const badPattern =
//     /(123|abc|abcd|qwerty|password|1111|0000|aaaa)/i
//     .test(v);

//   if (badPattern)
//     patterns++;

//   // CHARACTER POOL
//   if (/[A-Z]/.test(v))
//     pool += 26;

//   if (/[a-z]/.test(v))
//     pool += 26;

//   if (/[0-9]/.test(v))
//     pool += 10;

//   if (/[^A-Za-z0-9]/.test(v))
//     pool += 32;

//   // ENTROPY CALCULATION
//   let entropy = Math.round(
//     Math.log2(
//       Math.pow(pool || 1, v.length)
//     )
//   );

//   entropyText.textContent =
//     "Entropy: " + entropy + " bits";

//   // UPDATE STATS
//   document.getElementById("len").textContent =
//     v.length;

//   document.getElementById("entropy").textContent =
//     entropy;

//   document.getElementById("patterns").textContent =
//     patterns;

//   // CONDITIONS
//   const hasLength =
//     v.length >= 8;

//   const hasUpper =
//     /[A-Z]/.test(v);

//   const hasLower =
//     /[a-z]/.test(v);

//   const hasNumber =
//     /[0-9]/.test(v);

//   const hasSpecial =
//     /[^A-Za-z0-9]/.test(v);

//   let strength = "Weak";

//   // STRONG
//   if (
//     hasLength &&
//     hasUpper &&
//     hasLower &&
//     hasNumber &&
//     hasSpecial &&
//     !badPattern
//   ) {

//     strength = "Strong";

//     bar.style.width = "100%";

//     bar.style.background =
//       "#22c55e";

//     document.getElementById("time")
//       .textContent = "Centuries";
//   }

//   // MEDIUM
//   else if (
//     v.length >= 6 &&
//     (
//       hasUpper ||
//       hasNumber ||
//       hasSpecial
//     )
//   ) {

//     strength = "Medium";

//     bar.style.width = "60%";

//     bar.style.background =
//       "#f59e0b";

//     document.getElementById("time")
//       .textContent = "Years";
//   }

//   // WEAK
//   else {

//     strength = "Weak";

//     bar.style.width = "30%";

//     bar.style.background =
//       "#ef4444";

//     document.getElementById("time")
//       .textContent = "Instant";
//   }

//   // SHOW WARNINGS
//   showWarnings(v, strength);

//   // LIVE SUGGESTIONS
//   if (suggestionsEnabled) {

//     getSuggestions();
//   }
// });


// // ======================================
// // WARNING SYSTEM
// // ======================================
// function showWarnings(password, strength) {

//   let warnings = [];

//   // STRONG PASSWORD
//   if (strength === "Strong") {

//     strengthText.innerHTML =
//       "✅ Strength: " +
//       "<span style='color:#22c55e'>" +
//       "Strong" +
//       "</span>";

//     return;
//   }

//   // WARNINGS
//   if (password.length < 8)

//     warnings.push(
//       "⚠️ Use at least 8 characters"
//     );

//   if (!/[A-Z]/.test(password))

//     warnings.push(
//       "⚠️ Add uppercase letter"
//     );

//   if (!/[a-z]/.test(password))

//     warnings.push(
//       "⚠️ Add lowercase letter"
//     );

//   if (!/[0-9]/.test(password))

//     warnings.push(
//       "⚠️ Add a number"
//     );

//   if (!/[^A-Za-z0-9]/.test(password))

//     warnings.push(
//       "⚠️ Add special character"
//     );

//   if (
//     /(123|abc|abcd|qwerty|password|1111|0000|aaaa)/i
//     .test(password)
//   )

//     warnings.push(
//       "❌ Avoid common/repeated patterns"
//     );

//   // SHOW STRENGTH
//   strengthText.innerHTML =
//     "Strength: " + strength;

//   // SHOW WARNINGS
//   if (warnings.length > 0) {

//     strengthText.innerHTML +=
//       "<br><br>" +
//       warnings.join("<br>");
//   }
// }


// // ======================================
// // GENERATE PASSWORD
// // ======================================
// async function generatePasswords() {

//   const response =
//     await fetch('/generate_passwords');

//   const data =
//     await response.json();

//   // TAKE FIRST PASSWORD
//   const password =
//     data.passwords[0];

//   // PUT INTO INPUT
//   pwd.value = password;

//   // HIDE DROPDOWN
//   document.getElementById(
//     "suggestion-dropdown"
//   ).style.display = "none";

//   // RECHECK PASSWORD
//   pwd.dispatchEvent(
//     new Event("input")
//   );
// }


// // ======================================
// // SUGGESTION DROPDOWN
// // ======================================
// async function getSuggestions() {

//   const input =
//     document.getElementById("pwd");

//   const text =
//     input.value;

//   const dropdown =
//     document.getElementById(
//       "suggestion-dropdown"
//     );

//   // HIDE IF EMPTY
//   if (text.length === 0) {

//     dropdown.style.display = "none";

//     return;
//   }

//   const response =
//     await fetch(
//       `/password_suggestions/${text}`
//     );

//   const data =
//     await response.json();

//   dropdown.innerHTML = "";

//   // NO SUGGESTIONS
//   if (
//     data.suggestions.length === 0
//   ) {

//     dropdown.innerHTML =
//       "<div class='dropdown-item'>" +
//       "No suggestions found" +
//       "</div>";

//     dropdown.style.display =
//       "block";

//     return;
//   }

//   // SHOW SUGGESTIONS
//   data.suggestions.forEach(password => {

//     const item =
//       document.createElement("div");

//     item.classList.add(
//       "dropdown-item"
//     );

//     item.innerText = password;

//     item.onclick = () => {

//       input.value = password;

//       dropdown.style.display =
//         "none";

//       pwd.dispatchEvent(
//         new Event("input")
//       );
//     };

//     dropdown.appendChild(item);
//   });

//   dropdown.style.display =
//     "block";
// }


// // ======================================
// // CLOSE DROPDOWN
// // ======================================
// document.addEventListener(
//   "click",
//   function(event){

//     const input =
//       document.getElementById("pwd");

//     const dropdown =
//       document.getElementById(
//         "suggestion-dropdown"
//       );

//     if (
//       !input.contains(event.target) &&
//       !dropdown.contains(event.target)
//     ) {

//       dropdown.style.display =
//         "none";
//     }
//   }
// );


// // ======================================
// // SHOW/HIDE PASSWORD
// // ======================================
// const toggleBtn =
//   document.getElementById(
//     "togglePwd"
//   );

// const passwordInput =
//   document.getElementById("pwd");

// toggleBtn.addEventListener(
//   "click",
//   () => {

//     if (
//       passwordInput.type ===
//       "password"
//     ) {

//       passwordInput.type =
//         "text";

//       toggleBtn.innerHTML =
//         "🙈";

//     } else {

//       passwordInput.type =
//         "password";

//       toggleBtn.innerHTML =
//         "👁";
//     }
//   }
// );

const pwd = document.getElementById("pwd");

const bar = document.getElementById("bar");

const strengthText =
  document.getElementById("strengthText");

const entropyText =
  document.getElementById("entropyText");


// ======================================
// SUGGESTION TOGGLE
// ======================================
let suggestionsEnabled = false;

const suggestBtn =
  document.getElementById("suggestToggleBtn");

suggestBtn.addEventListener("click", () => {

  suggestionsEnabled = !suggestionsEnabled;

  const dropdown =
    document.getElementById("suggestion-dropdown");

  // ENABLE
  if (suggestionsEnabled) {

    suggestBtn.innerText =
      "Remove Suggestions";

    getSuggestions();
  }

  // DISABLE
  else {

    suggestBtn.innerText =
      "Get Suggestions";

    dropdown.style.display = "none";
  }
});


// ======================================
// PASSWORD ANALYZER
// ======================================
pwd.addEventListener("input", () => {

  let v = pwd.value;

  let pool = 0;

  let patterns = 0;

  // RESET WHEN EMPTY
  if (v.length === 0) {

    bar.style.width = "0%";

    bar.style.background = "#d1d5db";

    strengthText.innerHTML = "";

    entropyText.textContent =
      "Entropy: 0 bits";

    document.getElementById("len").textContent = "0";

    document.getElementById("entropy").textContent = "0";

    document.getElementById("patterns").textContent = "0";

    document.getElementById("time").textContent = "-";

    document.getElementById(
      "suggestion-dropdown"
    ).style.display = "none";

    return;
  }

  // ======================================
  // ADVANCED PATTERN DETECTION
  // ======================================

  const lowerPassword =
    v.toLowerCase();

  // COMMON WORDS
  const commonPattern =
    /(123|abc|abcd|qwerty|password|admin|welcome)/i
    .test(v);

  // REPEATED CHARACTERS
  const repeatedChars =
    /(.)\1{2,}/.test(v);

  // CONSECUTIVE NUMBERS
  const consecutiveNumbers =
    /012|123|234|345|456|567|678|789/
    .test(v);

  // CONSECUTIVE LETTERS
  const consecutiveLetters =
    /abc|bcd|cde|def|efg|fgh|ghi/i
    .test(v);

  // REPEATED WORDS/NAMES
  const words =
    lowerPassword.match(/[a-z]+/g) || [];

  let repeatedWord = false;

  for(let i = 0; i < words.length; i++){

    for(let j = i + 1; j < words.length; j++){

      if(words[i] === words[j]){

        repeatedWord = true;
      }
    }
  }

  // FINAL BAD PATTERN
  const badPattern =

    commonPattern ||

    repeatedChars ||

    consecutiveNumbers ||

    consecutiveLetters ||

    repeatedWord;

  if (badPattern)
    patterns++;

  // ======================================
  // CHARACTER POOL
  // ======================================

  if (/[A-Z]/.test(v))
    pool += 26;

  if (/[a-z]/.test(v))
    pool += 26;

  if (/[0-9]/.test(v))
    pool += 10;

  if (/[^A-Za-z0-9]/.test(v))
    pool += 32;

  // ======================================
  // ENTROPY CALCULATION
  // ======================================

  let entropy = Math.round(
    Math.log2(
      Math.pow(pool || 1, v.length)
    )
  );

  entropyText.textContent =
    "Entropy: " + entropy + " bits";

  // ======================================
  // UPDATE STATS
  // ======================================

  document.getElementById("len").textContent =
    v.length;

  document.getElementById("entropy").textContent =
    entropy;

  document.getElementById("patterns").textContent =
    patterns;

  // ======================================
  // CONDITIONS
  // ======================================

  const hasLength =
    v.length >= 8;

  const hasUpper =
    /[A-Z]/.test(v);

  const hasLower =
    /[a-z]/.test(v);

  const hasNumber =
    /[0-9]/.test(v);

  const hasSpecial =
    /[^A-Za-z0-9]/.test(v);

  let strength = "Weak";

  // ======================================
  // STRONG
  // ======================================

  if (
    hasLength &&
    hasUpper &&
    hasLower &&
    hasNumber &&
    hasSpecial &&
    !badPattern
  ) {

    strength = "Strong";

    bar.style.width = "100%";

    bar.style.background =
      "#22c55e";

    document.getElementById("time")
      .textContent = "Centuries";
  }

  // ======================================
  // MEDIUM
  // ======================================

  else if (
    v.length >= 6 &&
    (
      hasUpper ||
      hasNumber ||
      hasSpecial
    )
  ) {

    strength = "Medium";

    bar.style.width = "60%";

    bar.style.background =
      "#f59e0b";

    document.getElementById("time")
      .textContent = "Years";
  }

  // ======================================
  // WEAK
  // ======================================

  else {

    strength = "Weak";

    bar.style.width = "30%";

    bar.style.background =
      "#ef4444";

    document.getElementById("time")
      .textContent = "Instant";
  }

  // SHOW WARNINGS
  showWarnings(v, strength);

  // LIVE SUGGESTIONS
  if (suggestionsEnabled) {

    getSuggestions();
  }
});


// ======================================
// WARNING SYSTEM
// ======================================
function showWarnings(password, strength) {

  let warnings = [];

  // STRONG PASSWORD
  if (strength === "Strong") {

    strengthText.innerHTML =
      "✅ Strength: " +
      "<span style='color:#22c55e'>" +
      "Strong" +
      "</span>";

    return;
  }

  // WARNINGS
  if (password.length < 8)

    warnings.push(
      "⚠️ Use at least 8 characters"
    );

  if (!/[A-Z]/.test(password))

    warnings.push(
      "⚠️ Add uppercase letter"
    );

  if (!/[a-z]/.test(password))

    warnings.push(
      "⚠️ Add lowercase letter"
    );

  if (!/[0-9]/.test(password))

    warnings.push(
      "⚠️ Add a number"
    );

  if (!/[^A-Za-z0-9]/.test(password))

    warnings.push(
      "⚠️ Add special character"
    );

  if (
    /(123|abc|abcd|qwerty|password|admin|welcome)/i
    .test(password)
  )

    warnings.push(
      "❌ Avoid common passwords"
    );

  if (/(.)\1{2,}/.test(password))

    warnings.push(
      "❌ Avoid repeated characters"
    );

  if (
    /012|123|234|345|456|567|678|789/
    .test(password)
  )

    warnings.push(
      "❌ Avoid consecutive numbers"
    );

  if (
    /abc|bcd|cde|def|efg|fgh|ghi/i
    .test(password)
  )

    warnings.push(
      "❌ Avoid consecutive letters"
    );

  // REPEATED WORDS
  const words =
    password.toLowerCase()
    .match(/[a-z]+/g) || [];

  let repeatedWord = false;

  for(let i = 0; i < words.length; i++){

    for(let j = i + 1; j < words.length; j++){

      if(words[i] === words[j]){

        repeatedWord = true;
      }
    }
  }

  if(repeatedWord){

    warnings.push(
      "❌ Avoid repeated names or words"
    );
  }

  // SHOW STRENGTH
  strengthText.innerHTML =
    "Strength: " + strength;

  // SHOW WARNINGS
  if (warnings.length > 0) {

    strengthText.innerHTML +=
      "<br><br>" +
      warnings.join("<br>");
  }
}


// ======================================
// GENERATE PASSWORD
// ======================================
async function generatePasswords() {

  const response =
    await fetch('/generate_passwords');

  const data =
    await response.json();

  // TAKE FIRST PASSWORD
  const password =
    data.passwords[0];

  // PUT INTO INPUT
  pwd.value = password;

  // HIDE DROPDOWN
  document.getElementById(
    "suggestion-dropdown"
  ).style.display = "none";

  // RECHECK PASSWORD
  pwd.dispatchEvent(
    new Event("input")
  );
}


// ======================================
// SUGGESTION DROPDOWN
// ======================================
async function getSuggestions() {

  const input =
    document.getElementById("pwd");

  const text =
    input.value;

  const dropdown =
    document.getElementById(
      "suggestion-dropdown"
    );

  // HIDE IF EMPTY
  if (text.length === 0) {

    dropdown.style.display = "none";

    return;
  }

  const response =
    await fetch(
      `/password_suggestions/${text}`
    );

  const data =
    await response.json();

  dropdown.innerHTML = "";

  // NO SUGGESTIONS
  if (
    data.suggestions.length === 0
  ) {

    dropdown.innerHTML =
      "<div class='dropdown-item'>" +
      "No suggestions found" +
      "</div>";

    dropdown.style.display =
      "block";

    return;
  }

  // SHOW SUGGESTIONS
  data.suggestions.forEach(password => {

    const item =
      document.createElement("div");

    item.classList.add(
      "dropdown-item"
    );

    item.innerText = password;

    item.onclick = () => {

      input.value = password;

      dropdown.style.display =
        "none";

      pwd.dispatchEvent(
        new Event("input")
      );
    };

    dropdown.appendChild(item);
  });

  dropdown.style.display =
    "block";
}


// ======================================
// CLOSE DROPDOWN
// ======================================
document.addEventListener(
  "click",
  function(event){

    const input =
      document.getElementById("pwd");

    const dropdown =
      document.getElementById(
        "suggestion-dropdown"
      );

    if (
      !input.contains(event.target) &&
      !dropdown.contains(event.target)
    ) {

      dropdown.style.display =
        "none";
    }
  }
);


// ======================================
// SHOW/HIDE PASSWORD
// ======================================
const toggleBtn =
  document.getElementById(
    "togglePwd"
  );

const passwordInput =
  document.getElementById("pwd");

toggleBtn.addEventListener(
  "click",
  () => {

    if (
      passwordInput.type ===
      "password"
    ) {

      passwordInput.type =
        "text";

      toggleBtn.innerHTML =
        "🙈";

    } else {

      passwordInput.type =
        "password";

      toggleBtn.innerHTML =
        "👁";
    }
  }
);