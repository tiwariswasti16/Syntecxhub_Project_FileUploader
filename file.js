const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");

// Click upload
fileInput.addEventListener("change", handleFile);

// Drag events
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.style.borderColor = "white";
});

dropArea.addEventListener("dragleave", () => {
  dropArea.style.borderColor = "#1DB954";
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  fileInput.files = e.dataTransfer.files;
  handleFile();
});

// Handle file
function handleFile() {
  const file = fileInput.files[0];
  preview.innerHTML = "";

  if (!file) return;

  const fileName = document.createElement("p");
  fileName.innerText = file.name;
  preview.appendChild(fileName);

  // Image preview
  if (file.type.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    preview.appendChild(img);
  }
}