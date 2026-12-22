document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu
  var menuButton = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("primary-nav");

  if (menuButton && navMenu) {
    menuButton.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    var menuLinks = navMenu.querySelectorAll("a[href^='#']");
    for (var i = 0; i < menuLinks.length; i++) {
      menuLinks[i].addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  // Active nav link on scroll
  var sectionLinks = [];
  if (navMenu) {
    sectionLinks = navMenu.querySelectorAll("a[href^='#']");
  }

  function updateActiveLink() {
    var scrollPos = window.scrollY + 140;
    var activeId = "";

    for (var i = 0; i < sectionLinks.length; i++) {
      var id = sectionLinks[i].getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section && section.offsetTop <= scrollPos) {
        activeId = id;
      }
    }

    for (var j = 0; j < sectionLinks.length; j++) {
      var link = sectionLinks[j];
      var isMatch = false;
      if (link.getAttribute("href") === "#" + activeId) {
        isMatch = true;
      }

      if (isMatch) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    }
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // Project filters
  var filterButtons = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");
  var emptyMessage = document.getElementById("no-projects-msg");

  for (var f = 0; f < filterButtons.length; f++) {
    filterButtons[f].addEventListener("click", function () {
      var chosenFilter = this.getAttribute("data-filter");
      if (!chosenFilter) {
        chosenFilter = "all";
      }

      for (var b = 0; b < filterButtons.length; b++) {
        if (filterButtons[b] === this) {
          filterButtons[b].classList.add("active");
        } else {
          filterButtons[b].classList.remove("active");
        }
      }

      var shownCount = 0;
      for (var c = 0; c < projectCards.length; c++) {
        var card = projectCards[c];
        var categoryText = card.getAttribute("data-category");
        if (!categoryText) {
          categoryText = "";
        }

        var categories = categoryText.split(" ");
        var showCard = false;
        if (chosenFilter === "all") {
          showCard = true;
        } else if (categories.indexOf(chosenFilter) !== -1) {
          showCard = true;
        }

        if (showCard) {
          card.hidden = false;
          shownCount = shownCount + 1;
        } else {
          card.hidden = true;
        }
      }

      if (emptyMessage) {
        if (shownCount > 0) {
          emptyMessage.hidden = true;
        } else {
          emptyMessage.hidden = false;
        }
      }
    });
  }

  // Demo contact form validation
  var form = document.getElementById("contact-form");
  var feedback = document.getElementById("form-feedback");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("name");
      var emailInput = document.getElementById("email");
      var subjectInput = document.getElementById("subject");
      var messageInput = document.getElementById("message");

      var nameError = document.getElementById("name-error");
      var emailError = document.getElementById("email-error");
      var subjectError = document.getElementById("subject-error");
      var messageError = document.getElementById("message-error");

      var allValid = true;

      if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        nameInput.setAttribute("aria-invalid", "true");
        allValid = false;
      } else {
        nameError.textContent = "";
        nameInput.setAttribute("aria-invalid", "false");
      }

      var emailVal = emailInput.value.trim();
      if (emailVal === "" || emailVal.indexOf("@") === -1 || emailVal.indexOf(".") === -1) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.setAttribute("aria-invalid", "true");
        allValid = false;
      } else {
        emailError.textContent = "";
        emailInput.setAttribute("aria-invalid", "false");
      }

      if (subjectInput.value.trim() === "") {
        subjectError.textContent = "Please enter a subject.";
        subjectInput.setAttribute("aria-invalid", "true");
        allValid = false;
      } else {
        subjectError.textContent = "";
        subjectInput.setAttribute("aria-invalid", "false");
      }

      if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter a message.";
        messageInput.setAttribute("aria-invalid", "true");
        allValid = false;
      } else {
        messageError.textContent = "";
        messageInput.setAttribute("aria-invalid", "false");
      }

      if (feedback) {
        if (allValid) {
          feedback.textContent =
            "Demo check passed: no message was sent. Email junaid.avais1590@gmail.com directly.";
        } else {
          feedback.textContent =
            "Please fix the errors above. Your typed text was kept.";
        }
      }
    });
  }
});
