function calculateEMI() {
    const p = parseFloat(document.getElementById('principal').value);
    const r = parseFloat(document.getElementById('rate').value) / 12 / 100;
    const n = parseFloat(document.getElementById('tenure').value);
    const resultDiv = document.getElementById('result');

    if (p && r && n && p > 0 && r > 0 && n > 0) {
        const emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        
        // Formats to standard Indian numbering system (e.g., ₹1,00,000.00)
        const formattedEMI = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(emi);

        resultDiv.innerHTML = `Monthly EMI: <span class="text-accent">${formattedEMI}</span>`;
    } else {
        resultDiv.innerHTML = `<span class="text-red-500 text-sm">Please enter valid positive numbers.</span>`;
    }
}