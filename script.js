document.getElementById('studentForm').addEventListener('submit', async function (e){
    e.preventDefault();

    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value
    };

    const response = await fetch("http://localhost:5000/students",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
    const result = await response.json();
    document.getElementById('msg').innerText = result.message;
});