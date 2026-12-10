let inputBox = document.getElementById("input");

document.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
  let v = b.innerText;
  if (v === "AC") inputBox.value = "";
  else if (v === "DEL") inputBox.value = inputBox.value.slice(0, -1);
  else if (v === "=") calculate();
  else inputBox.value += v;
}));

function calculate() {
  try {
    let text = inputBox.value.replace(/\s/g, "");
    if (!text) return;

    let nums = [], signs = [], n = "";
    for (let c of text) {
      if ("0123456789.".includes(c)) n += c;
      else { nums.push(Number(n)); signs.push(c); n = ""; }
    }
    nums.push(Number(n));

    let order = ["/", "%", "*", "+", "-"];

    for (let sign of order) {
      let i = 0;
      while (i < signs.length) {
        if (signs[i] === sign) {
          let a = nums[i];
          let b = nums[i + 1];
          let answer = sign === "+" ? a + b : sign === "-" ? a - b : sign === "*" ? a * b : sign === "/" ? a / b : a % b;
          nums.splice(i, 2, answer);
          signs.splice(i, 1);
        } else i++;
      }
    }

    inputBox.value = nums[0];
  } catch { inputBox.value = "Error"; }
}