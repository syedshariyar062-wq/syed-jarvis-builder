function calculate(a, b, operation) {
    switch (operation) {
        case 'add':
        case '+':
            return a + b;
        case 'subtract':
        case '-':
            return a - b;
        default:
            throw new Error('Unsupported operation. Use "add" (+) or "subtract" (-).');
    }
}
