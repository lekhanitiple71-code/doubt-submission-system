document.getElementById("my_form").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    firebase.database().ref("doubts").push({
        name: name,
        email: email,
        message: message
    });

    alert("Data Firebase me save ho gaya 🔥");
    document.getElementById("my_form").reset();
});// Firebase se data read karna
firebase.database().ref("doubts").on("value", function(snapshot) {
    let list = document.getElementById("doubtsList");
    list.innerHTML = ""; // clear old data

    snapshot.forEach(function(childSnapshot) {
        let data = childSnapshot.val();

        let div = document.createElement("div");
        div.style.border = "1px solid gray";
        div.style.margin = "10px";
        div.style.padding = "10px";

        div.innerHTML = `
            <p><b>Name:</b> ${data.name}</p>
            <p><b>Email:</b> ${data.email}</p>
            <p><b>Message:</b> ${data.message}</p>
        `;

        list.appendChild(div);
    });
});