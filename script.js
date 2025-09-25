function addNote() {
  const input = document.getElementById("noteInput");
  const noteText = input.value.trim();

  if (noteText === "") {
    alert("Lütfen bir not yazın!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = noteText;

  document.getElementById("notesList").appendChild(li);

  input.value = ""; // Metin kutusunu temizle
}
