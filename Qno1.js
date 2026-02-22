function BankAcc(firstBalance) {
    let balance = firstBalance;
    return {
        function deposit(balance){
            if(balance>0){
                balance+=amount;
                console.log(`deposited:${amount}`)
            }
            else{
                console.log("not valid amount");
            }

        }
        function withdraw(balance) {
            if (balance<= balance && balance > 0) {
                console.log("withdraw amount");
            }
            else {
                console.log("insufficient balance");
            }
        }
    }
}
const account = BankAcc(800);
