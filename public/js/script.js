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