function login(event) {
  event.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "test@gmail.com" && password === "test@123") {
    alert("Login successful");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password");
  }
}

function bookAppointment(event) {
  event.preventDefault();
  alert("Appointment booked successfully!");
}
