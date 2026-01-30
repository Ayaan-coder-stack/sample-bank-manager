class bankAccount {
  #balance = 0; // Private balance

  constructor(owner, accountNumber, balance) {
    this.#balance = balance;
    this.accNo = accountNumber;
    this.owner = owner;
  }

  deposit(a) {
    this.#balance += a;
  }

  withdrawal(a) {
    if (this.#balance >= a) {
      this.#balance -= a;
    }
  }
  getBalance() {
    return this.#balance;
  }

  showBalance() {
    console.log(`${this.owner}'s balance is ${this.#balance}`);
  }
}

const acc = new bankAccount("Jawwad", "07345793475939485", 1000)
acc.deposit(1500)
acc.showBalance()
acc.withdrawal(300)
acc.showBalance()

class savingsAccount extends bankAccount {
  constructor(owner, accountNumber, balance, interestRate) {
    super(owner, accountNumber, balance);
    this.intRate = interestRate;
  }

  addInterest() {
    this.deposit(this.intRate);
  }

  showBalance() {
    console.log(`${this.owner}'s savings balance is ${this.getBalance()}`);
  }
}

const acc2 = new savingsAccount("Jawwad", "07345793475939485", 1000, 100);
acc2.addInterest();
acc2.showBalance();
