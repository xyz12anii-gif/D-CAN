// Typing Effect
const text = "Galaxy powered digital platform | Fast • Secure • Smart";
let i = 0;

function type(){
  if(i < text.length){
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 70);
  }
}
type();

// WhatsApp Form
function sendWhatsApp(){
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const url =
    "https://wa.me/918910880020?text=" +
    "Name: " + name + "%0A" +
    "Phone: " + phone + "%0A" +
    "Message: " + message;

  window.open(url, "_blank");
}
