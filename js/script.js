$(function () {
  // Dark mode initialization & toggle
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark-mode");
  }

  const $toggleBtn = $('<button id="darkModeToggle" aria-label="Toggle Dark Mode" title="Toggle Dark Mode">🌙</button>');
  $toggleBtn.css({
    background: "transparent",
    border: "1px solid var(--line)",
    "border-radius": "50%",
    width: "38px",
    height: "38px",
    cursor: "pointer",
    display: "flex",
    "align-items": "center",
    "justify-content": "center",
    "font-size": "1.1rem",
    "margin-left": "16px",
    "flex-shrink": "0",
    transition: "all 0.2s ease"
  });

  if ($("body").hasClass("dark-mode")) {
    $toggleBtn.text("☀️");
  }

  if ($(".navbar").length && !$("#darkModeToggle").length) {
    $(".menu-toggle").before($toggleBtn);
  }

  $toggleBtn.on("click", function () {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    $(this).text(isDark ? "☀️" : "🌙");
  });

  // Mobile navigation menu
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });

  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
  });

  // Smooth content fade-in effect
  $(".page-main, .hero").hide().fadeIn(500);

  // Automatically display current year
  $(".year").text(new Date().getFullYear());

  // Trigger skill bar width animation
  setTimeout(() => {
    $(".skill-track span").each(function () {
      const currentWidth = $(this)[0].style.width;
      $(this).css("width", "0").animate({ width: currentWidth }, 1000);
    });
  }, 250);

  // Project Filtering
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    const filter = $(this).attr("data-filter");
    
    $(".project-card").each(function () {
      const category = $(this).attr("data-category");
      if (filter === "all" || category === filter) {
        $(this).fadeIn(300);
      } else {
        $(this).fadeOut(200);
      }
    });
  });

  // Back to top button
  const $backToTop = $("#backToTop");
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 300) {
      $backToTop.fadeIn();
    } else {
      $backToTop.fadeOut();
    }
  });

  $backToTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
    return false;
  });

  // Front-end contact form validation & success state
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();

    if (name.length < 2 || !email || message.length < 10) {
      $("#formMessage")
        .text("Please complete all fields correctly (Name >= 2 chars, valid email, message >= 10 chars).")
        .css({ color: "#dc2626", background: "#ffeeef", padding: "10px", "border-radius": "8px" });
      return;
    }

    $("#formMessage")
      .text("Thank you, " + name + "! Your message has been validated successfully.")
      .css({ color: "#16a34a", background: "#f0fdf4", padding: "10px", "border-radius": "8px" });
    this.reset();
  });

  // Print biodata handler
  $("#printBtn").on("click", function () {
    const printContent = $(".page-main").html();
    const printWindow = window.open('', '_blank', 'width=850,height=700');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Bio-data - Divya R Goudar</title>
          <link rel="stylesheet" href="css/style.css">
          <style>
            body { background: white; padding: 40px; font-family: Arial, sans-serif; }
            .button-row { display: none !important; }
            .content-card { box-shadow: none !important; border: 0 !important; }
          </style>
        </head>
        <body>
          <div class="container page-main">
            ${printContent}
          </div>
          <script>
            setTimeout(() => {
              window.print();
            }, 600);
          </script>
        </body>
        </html>
      `);
      printWindow.document.close();
    } else {
      window.print();
    }
  });
});