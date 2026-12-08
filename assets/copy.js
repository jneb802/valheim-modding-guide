document.querySelectorAll("pre").forEach(function (pre) {
  var wrapper = document.createElement("div");
  wrapper.className = "code-block";
  pre.parentNode.insertBefore(wrapper, pre);
  wrapper.appendChild(pre);

  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy-button";
  button.textContent = "Copy";
  button.setAttribute("aria-label", "Copy code to clipboard");
  wrapper.appendChild(button);

  button.addEventListener("click", function () {
    var text = pre.innerText.replace(/\n$/, "");
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = "Copied";
      button.classList.add("copied");
      setTimeout(function () {
        button.textContent = "Copy";
        button.classList.remove("copied");
      }, 1500);
    });
  });
});
