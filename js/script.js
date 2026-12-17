$(function () {
  const $form = $("#regForm");

  // Client-side checks (the server checks everything again)
  function validate() {
    const value = name => $.trim($form.find(`[name="${name}"]`).val());
    const errors = [];
    if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(value("name"))) errors.push("Enter a valid name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.push("Enter a valid email.");
    if (!/^[6-9]\d{9}$/.test(value("phone"))) errors.push("Enter a valid 10-digit mobile number.");
    if (!value("dob")) errors.push("Select your date of birth.");
    if (!$form.find("[name=gender]:checked").length) errors.push("Select your gender.");
    if (!value("course")) errors.push("Select a course.");
    if (!value("address")) errors.push("Enter your address.");
    if (!$form.find("[name=agree]").is(":checked")) errors.push("Please tick the confirmation box.");
    return errors;
  }

  function showErrors(list) {
    $("#errors").empty();
    $.each(list, (i, msg) => $("<div>").text(msg).appendTo("#errors"));
  }

  $form.on("submit", function (e) {
    e.preventDefault();
    const errors = validate();
    showErrors(errors);
    if (errors.length) return;

    const $button = $form.find("[type=submit]").prop("disabled", true);
    $.ajax({ url: "submit.php", method: "POST", data: $form.serialize(), dataType: "json" })
      .done(function (res) {
        $("#details").empty();
        $.each(res.data, function (label, val) {
          // .text() prevents user input being run as HTML
          $("<tr>").append($("<th scope='row'>").text(label), $("<td>").text(val)).appendTo("#details");
        });
        $("#regInfo").text(`Registration ID: ${res.id} | Submitted on: ${res.time}`);
        $("#formCard").hide();
        $("#result").prop("hidden", false).hide().fadeIn();
      })
      .fail(function (xhr) {
        showErrors(xhr.responseJSON?.errors || ["Could not reach the server. Please try again."]);
      })
      .always(() => $button.prop("disabled", false));
  });

  $form.on("reset", () => showErrors([]));
  $("#print").on("click", () => window.print());
  $("#again").on("click", function () {
    $form[0].reset();
    $("#result").prop("hidden", true);
    $("#formCard").show();
  });
});
