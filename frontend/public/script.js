const form = document.getElementById('addForm');

const result = document.getElementById('result');

const error = document.getElementById('error');


form.addEventListener('submit', async function(event) {

    event.preventDefault();

    const num1 = document.getElementById('num1').value;

    const num2 = document.getElementById('num2').value;

    result.innerText = "";

    error.innerText = "";

    try {

        const response = await fetch('/api/add', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                num1: Number(num1),
                num2: Number(num2)
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }

        result.innerText = "Sum = " + data.result;

    }

    catch (err) {

        error.innerText = err.message;

    }

});