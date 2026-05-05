const form = document.querySelector("form");
//the below usecase will give you empty value
// const weight = parseInt(document.querySelector('#weight').value)
//whenever we submit a form it happens through post type or get type

const results = document.querySelector("#results");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const weight = parseInt(document.querySelector("#weight").value);
  const height = parseInt(document.querySelector("#height").value);
  

  if (height <= 0 || isNaN(height)) {
    results.innerHTML = "Please give a valid height";
  } else if (weight <= 0 || isNaN(weight)) {
    results.innerHTML = "Please give a valid weight";
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    //show the result
    let category = "";
    let className = "";

    if (bmi < 18.6) {
      category = "Underweight";
      className = "underweight";
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      category = "Normal";
      className = "normal";
    } else {
      category = "Overweight";
      className = "overweight";
    }
    results.style.display = 'block'
    results.innerHTML = `
      <h2>Your BMI is: ${bmi}</h2>
      <div class="category ${className}">${category}</div>
  `;
  }
});
