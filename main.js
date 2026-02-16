const generateBtn = document.getElementById('generate');
const numbersContainer = document.getElementById('numbers');

generateBtn.addEventListener('click', () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }

    numbersContainer.innerHTML = '';
    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    for (const number of sortedNumbers) {
        const circle = document.createElement('div');
        circle.classList.add('number');
        circle.textContent = number;
        
        let colorClass = 'color-5';
        if (number <= 10) {
            colorClass = 'color-1';
        } else if (number <= 20) {
            colorClass = 'color-2';
        } else if (number <= 30) {
            colorClass = 'color-3';
        } else if (number <= 40) {
            colorClass = 'color-4';
        }
        
        circle.classList.add(colorClass);
        numbersContainer.appendChild(circle);
    }
});