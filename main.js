document.addEventListener("DOMContentLoaded", function () {
  var projects = document.querySelectorAll(".project");
  projects.forEach(function (project) {
    var btn = project.querySelector(".toggle");
    var content = project.querySelector(".content");
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.textContent = expanded ? "▷" : "▽";
      content.hidden = expanded;
    });
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "▷";
    content.hidden = true;
  });

  var expandAll = document.getElementById("expand-all");
  var collapseAll = document.getElementById("collapse-all");
  expandAll.addEventListener("click", function () {
    projects.forEach(function (project) {
      var btn = project.querySelector(".toggle");
      var content = project.querySelector(".content");
      btn.setAttribute("aria-expanded", "true");
      btn.textContent = "▽";
      content.hidden = false;
    });
  });
  collapseAll.addEventListener("click", function () {
    projects.forEach(function (project) {
      var btn = project.querySelector(".toggle");
      var content = project.querySelector(".content");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "▷";
      content.hidden = true;
    });
  });
});
