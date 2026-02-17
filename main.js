$("#myForm").submit(function (event) {
  event.preventDefault();
  let valid = true;
  let name = $("#name").val().trim();
  let email = $("#email").val().trim();
  let password = $("#password").val().trim();

  //   $(".error").text("");
  if (name === "") {
    $("#nameError").text("name required");
    valid = false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    $("#emailError").text("email required");
    valid = false;
  } else if (!emailRegex.test(email)) {
    $("#emailError").text("email is not vaild");

    valid = false;
  }
  if (password === "") {
    $("#passwordError").text("password required");
    valid = false;
  }
  if (valid) {
    alert("submit successfully");
    $(this)[0].reset();
  }
});
