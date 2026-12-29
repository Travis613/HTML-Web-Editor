const editor = ace.edit("editor");
const preview = document.getElementById("preview");

editor.setTheme("ace/theme/monokai");
editor.session.setMode("ace/mode/html");
editor.setValue(localStorage.getItem("code"));

document.getElementById("editor").style.fontSize = "15px";

document.getElementById("preview").srcdoc = localStorage.getItem("code");

editor.addEventListener("input", function (event) {
  event.preventDefault;
  localStorage.setItem("code", editor.getValue());
  preview.srcdoc = localStorage.getItem("code");
});
