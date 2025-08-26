// 1. Rectangle Constructor Function
function Rectangle(width, height) {
    this.width = width;
    this.height = height;
}

// Instance method to calculate area
Rectangle.prototype.getArea = function() {
    return this.width * this.height;
};

// Static method to check if it's a square
Rectangle.isSquare = function(rectangle) {
    if (rectangle instanceof Rectangle) {
        return rectangle.width === rectangle.height;
    }
    return false;
};

// Example Usage (for testing in browser console or direct output)
const rect1 = new Rectangle(10, 5);
const rect2 = new Rectangle(7, 7);

let output = "";
output += `Rectangle 1 (width: ${rect1.width}, height: ${rect1.height}):\n`;
output += `Area: ${rect1.getArea()}\n`;
output += `Is Square: ${Rectangle.isSquare(rect1)}\n\n`;

output += `Rectangle 2 (width: ${rect2.width}, height: ${rect2.height}):\n`;
output += `Area: ${rect2.getArea()}\n`;
output += `Is Square: ${Rectangle.isSquare(rect2)}\n\n`;

document.getElementById("output").textContent = output;




// 2. BankAccount Constructor Function
function BankAccount(accountNumber, balance) {
    let _accountNumber = accountNumber; // Private variable
    let _balance = balance; // Private variable

    // Getter for accountNumber
    Object.defineProperty(this, 'accountNumber', {
        get: function() {
            return _accountNumber;
        },
        set: function(newAccountNumber) {
            if (typeof newAccountNumber === 'string' && newAccountNumber.length > 0) {
                _accountNumber = newAccountNumber;
            } else {
                console.error('Invalid account number');
            }
        }
    });

    // Getter and Setter for balance
    Object.defineProperty(this, 'balance', {
        get: function() {
            return _balance;
        },
        set: function(newBalance) {
            if (typeof newBalance === 'number' && newBalance >= 0) {
                _balance = newBalance;
            } else {
                console.error('Invalid balance');
            }
        }
    });

    // Instance method to deposit funds
    this.deposit = function(amount) {
        if (typeof amount === 'number' && amount > 0) {
            _balance += amount;
            console.log(`Deposited ${amount}. New balance: ${_balance}`);
        } else {
            console.error('Invalid deposit amount');
        }
    };
}

// Static method to transfer funds between accounts
BankAccount.transferFunds = function(fromAccount, toAccount, amount) {
    if (!(fromAccount instanceof BankAccount) || !(toAccount instanceof BankAccount)) {
        console.error('Both arguments must be BankAccount instances.');
        return false;
    }
    if (typeof amount !== 'number' || amount <= 0) {
        console.error('Transfer amount must be a positive number.');
        return false;
    }
    if (fromAccount.balance < amount) {
        console.error('Insufficient funds in the source account.');
        return false;
    }

    fromAccount.balance -= amount;
    toAccount.balance += amount;
    console.log(`Transferred ${amount} from ${fromAccount.accountNumber} to ${toAccount.accountNumber}.`);
    console.log(`${fromAccount.accountNumber} new balance: ${fromAccount.balance}`);
    console.log(`${toAccount.accountNumber} new balance: ${toAccount.balance}`);
    return true;
};

// Example Usage (for testing in browser console or direct output)
const account1 = new BankAccount('ACC001', 1000);
const account2 = new BankAccount('ACC002', 500);

output += `\nBank Account 1 (Account No: ${account1.accountNumber}, Balance: ${account1.balance}):\n`;
account1.deposit(200);
output += `New Balance (Account 1): ${account1.balance}\n\n`;

output += `Bank Account 2 (Account No: ${account2.accountNumber}, Balance: ${account2.balance}):\n`;
output += `New Balance (Account 2): ${account2.balance}\n\n`;

BankAccount.transferFunds(account1, account2, 300);
output += `After transfer - Account 1 Balance: ${account1.balance}\n`;
output += `After transfer - Account 2 Balance: ${account2.balance}\n\n`;

document.getElementById("output").textContent = output;


