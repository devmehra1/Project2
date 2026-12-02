(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

// Dark Mode
const themeSwitch = document.getElementById("themeSwitch");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

if (themeSwitch) {
  themeSwitch.checked = savedTheme === "dark";

  themeSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", themeSwitch.checked);

    localStorage.setItem(
      "theme",
      themeSwitch.checked ? "dark" : "light"
    );
  });
}

const input = document.getElementById("destinationSearch");
const box = document.getElementById("suggestions");

if (input && box) {
  input.addEventListener("input", async () => {
    box.innerHTML = "";
    if (!input.value.trim()) return;

    const res = await fetch(`/listings/search/suggestions?q=${encodeURIComponent(input.value)}`);
    const data = await res.json();

    data.forEach(location => {
      const div = document.createElement("div");
      div.textContent = location;
      div.className = "suggestion-item";
      div.onclick = () => {
        input.value = location;
        box.innerHTML = "";
      };
      box.appendChild(div);
    });
  });
}