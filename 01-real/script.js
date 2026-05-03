// Small interactions (Bootstrap handles the rest)
$(document).ready(function () {
  // Year in footer
  $("#year").text(new Date().getFullYear());

  const toastEl = document.getElementById("copyToast");
  let toastInstance = null;
  if (toastEl) {
    // bootstrap.Toast is available because bootstrap.bundle.min.js is loaded
    toastInstance = new bootstrap.Toast(toastEl, { delay: 1800 });
  }

  // Smooth scroll for in-page navigation
  $("a[href^='#']").on("click", function (e) {
    const targetId = $(this).attr("href");
    if (!targetId || targetId === "#") return;

    const $target = $(targetId);
    if ($target.length === 0) return;

    e.preventDefault();
    const top = $target.offset().top - 18;
    $("html, body").stop().animate(
      { scrollTop: Math.max(0, top) },
      750,
      "swing"
    );
  });

  // jQuery class-based animations on interactive buttons/links
  const $animTargets = $(
    ".btn, .cv-nav__link, .cv-link-pill, .accordion-button"
  );

  $animTargets.on("mouseenter focus", function () {
    $(this).addClass("anim-hover");
  });

  $animTargets.on("mouseleave blur", function () {
    $(this).removeClass("anim-hover");
  });

  $animTargets.on("click", function () {
    const $el = $(this);
    $el.removeClass("anim-click");
    // Reflow so animation can replay on repeated clicks
    void this.offsetWidth;
    $el.addClass("anim-click");
    setTimeout(function () {
      $el.removeClass("anim-click");
    }, 360);
  });

  // Copy email button
  $(".copy-email").on("click", async function () {
    const email = $(this).data("email");
    try {
      await navigator.clipboard.writeText(email);
      if (toastInstance) toastInstance.show();
    } catch (e) {
      // Fallback for browsers without clipboard permissions
      window.location.href = "mailto:" + email;
    }
  });
});

