window.onload = function() {
    document.querySelector('#calculate').onclick = calculateTip;
};

function calculateTip() {
    let amount = document.querySelector('#amount').value;
    let persons = document.querySelector('#persons').value;
    let service = document.querySelector('#services').value;

    // Validate inputs
    if (amount === '' || isNaN(amount) || parseFloat(amount) <= 0) {
        alert("Please enter a valid bill amount");
        return;
    }

    if (service === 'select') {
        alert("Please select a service rating");
        return;
    }

    if (persons === '' || isNaN(persons) || parseInt(persons) <= 0) {
        alert("Please enter a valid number of people");
        return;
    }

    // Convert to numbers
    amount = parseFloat(amount);
    persons = parseInt(persons);
    service = parseFloat(service);

    // Calculate tip amount
    let tipAmount = amount * service;

    // Calculate tip per person
    let tipPerPerson = (tipAmount / persons).toFixed(2);

    // Calculate total amount owed per person (bill + tip)
    let totalPerPerson = ((amount + tipAmount) / persons).toFixed(2);

    // Display results
    document.querySelector('#tip-amount').innerHTML = tipPerPerson;
    document.querySelector('#total').innerHTML = totalPerPerson;

    // Show or hide "each" based on number of persons
    if (persons === 1) {
        document.querySelector('#each').style.display = 'none';
        document.querySelector('#tip-each').style.display = 'none';
    } else {
        document.querySelector('#each').style.display = 'inline';
        document.querySelector('#tip-each').style.display = 'inline';
    }

    // Show the tip section
    document.querySelector('.tip').style.display = 'block';
}