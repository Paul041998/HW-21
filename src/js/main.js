document.addEventListener("DOMContentLoaded", () => {
  const myDateDiv = document.getElementById("myDate");
  const birthInput = document.getElementById("birthInput");
  const submitBtn = document.getElementById("submitBtn");
  const messageContainer = document.getElementById("messageContainer");

  const myBirthday = moment("1990-05-12"); 
  myDateDiv.innerHTML = `<strong>Моя дата народження:</strong> ${myBirthday.format("DD MMMM YYYY")}`;

  submitBtn.addEventListener("click", () => {
    messageContainer.innerHTML = "";

    const userDate = birthInput.value.trim();

    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

    if (!regex.test(userDate)) {
      messageContainer.innerHTML = `<div class="alert alert-danger" role="alert">
        Некоректний формат! Використовуйте ДД/ММ/РРРР
      </div>`;
      return;
    }

    const formattedDate = moment(userDate, "DD/MM/YYYY").format("YYYY-MM-DD");

    messageContainer.innerHTML = `<div class="alert alert-success" role="alert">
      Ваша дата народження: ${formattedDate}
    </div>`;
  });
});
