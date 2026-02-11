$(document).ready(function() {

  // Load feedback
  function loadFeedback() {
    let feedbackData =
      JSON.parse(localStorage.getItem("feedback")) || [];

    $("#feedbackList").empty();

    feedbackData.forEach(fb => {
      $("#feedbackList").append(
        `<li class="list-group-item">
          <strong>Rating:</strong> ${fb.rating} ⭐ |
          <strong>Comment:</strong> ${fb.comments}
        </li>`
      );
    });
  }

  loadFeedback();


  // Hover stars
  $("#ratingStars i").on("mouseover", function() {
    let val = $(this).data("value");

    $("#ratingStars i").each(function(index) {
      $(this).toggleClass("hover", index < val);
    });

  }).on("mouseout", function() {
    $("#ratingStars i").removeClass("hover");
  });


  // Click stars
  $("#ratingStars i").on("click", function() {
    let val = $(this).data("value");

    $("#rating").val(val);

    $("#ratingStars i").each(function(index) {
      $(this).toggleClass("selected", index < val);
    });
  });


  // Submit feedback
  $("#submitBtn").on("click", function(e) {
    e.preventDefault();

    let rating = $("#rating").val();
    let comments = $("#comments").val().trim();

    if (!rating) {
      $("#formMessage").html(
        '<div class="alert alert-danger">⚠ Please select a star rating.</div>'
      );
      return;
    }

    if (!comments) {
      $("#formMessage").html(
        '<div class="alert alert-danger">⚠ Please enter your comments.</div>'
      );
      return;
    }

    let feedbackData =
      JSON.parse(localStorage.getItem("feedback")) || [];

    feedbackData.push({ rating, comments });

    localStorage.setItem(
      "feedback",
      JSON.stringify(feedbackData)
    );

    $("#formMessage").html(
      '<div class="alert alert-success">✅ Thank you for your feedback!</div>'
    );

    $("#rating").val("");
    $("#comments").val("");
    $("#ratingStars i").removeClass("selected");

    loadFeedback();
  });

});
