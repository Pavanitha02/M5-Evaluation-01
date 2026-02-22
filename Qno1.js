function BankAcc(firstBalance) {
    let balance = firstBalance;
    return {
        function deposit(amount){
            if(balance>0){
                balance+=amount;
                console.log(`deposited:${amount}`)
            }
            else{
                console.log("not valid amount");
            }

        }
        function withdraw(amount) {
            if (amount<= balance && amount > 0) {
                console.log("withdraw amount");
            }
            else {
                console.log("insufficient balance");
            }
        }
        function getBalance(){
            return balance;
        }
    }
}
const account = BankAcc(800);
account.deposite(500);
account.withdraw(200);
console.log("balance:",account.getBalance());

