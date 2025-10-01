
const checkBtn = document.getElementById('check-btn');
const textInput = document.getElementById('text-input');
const resultDiv = document.getElementById('result');

const isPalindrome = (str) => {
    
    const cleanedStr = str.replace(/[\W_]/g, '').toLowerCase();

    
    const reversedStr = cleanedStr.split('').reverse().join('');

    
    return cleanedStr === reversedStr;
};

const handleCheck = () => {
    const originalInput = textInput.value;

    
    if (originalInput.trim() === '') {
        alert('Please input a value');
        resultDiv.innerHTML = ''; 
        return;
    }
    const result = isPalindrome(originalInput);
    const message = result
        ? `<span style="font-weight: bold;">${originalInput}</span> is a palindrome.`
        : `<span style="font-weight: bold;">${originalInput}</span> is not a palindrome.`;
    const messageType = result ? 'success' : 'info';
    displayMessage(message, messageType);
};

const displayMessage = (message, type) => {
    resultDiv.innerHTML = message;
    resultDiv.className = 'result-display';

    switch (type) {
        case 'success':
            resultDiv.classList.add('text-green-400');
            break;
        case 'info':
            resultDiv.classList.add('text-yellow-400');
            break;
    }
}

checkBtn.addEventListener('click', handleCheck);
textInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        handleCheck();
    }
});