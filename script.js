// Contact Form Submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("sonu_v").value; // Make sure input ID is "sonu_v"
  const response = document.getElementById("response");

  response.innerText = `Thank you, ${name}! Your message has been sent successfully.`;
  this.reset();
});
