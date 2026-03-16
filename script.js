let totalIncome = 0;
let totalExpense = 0;
let totalProfit = 0;

let localStorVal = localStorage.getItem('itemLists');
let localStorTotExp = localStorage.getItem('totalExpense');
let localStorTotInc = localStorage.getItem('totalIncome');
let localStorTotPro = localStorage.getItem('totalProfit');

let itemLists = [];

if (localStorVal) {
    itemLists = JSON.parse(localStorVal);
};

if (localStorTotExp) {
    totalExpense = localStorTotExp;
};

if (localStorTotInc) {
    totalIncome = localStorTotInc;
};

if (localStorTotPro) {
    totalProfit = localStorTotPro;
};

function calculatorProfit() {
    let itemDetail = document.getElementById("itemName").value;
    let itemAmount = Number(document.getElementById("itemAmount").value);
    let listObj = {}
    if (itemAmount < 0) {
        let filterAmount = -(itemAmount);
        listObj = {
            name: itemDetail,
            amount: filterAmount,
            type: "Loss"
        }

        totalExpense += filterAmount;

    } else {
        listObj = {
            name: itemDetail,
            amount: itemAmount,
            type: "Profit"
        }

        totalIncome += itemAmount;
    }

    totalProfit = totalIncome - totalExpense;

    itemLists.unshift(listObj);

    let converItemToStr = JSON.stringify(itemLists);

    localStorage.setItem('totalExpense', totalExpense);

    localStorage.setItem('totalIncome', totalIncome);

    localStorage.setItem('totalProfit', totalProfit);

    localStorage.setItem('itemLists', converItemToStr);

    printProfitAndLoss()

}

function printProfitAndLoss() {
    document.getElementById("totalInco").innerHTML = `<span>+PKR</span>${totalIncome}`;
    document.getElementById("totalExpen").innerHTML = `<span>-PKR</span>${totalExpense}`;
    document.getElementById("totalPro").innerHTML = `<span>PKR</span>${totalProfit}`;


    let result = "";

    for (let i = 0; i < itemLists.length; i++) {

        let resultColor;
        if (itemLists[i].type == "Loss") {
            resultColor = "loss"

        } else {
            resultColor = "profit"
        }

        result +=
            `<div class="contain-list">
            <h1 class="${resultColor}">Your ${resultColor}</h1>
            <div class="item-list ${resultColor}">
                <h3>${itemLists[i].name}</h3>
                <h3><span>PKR</span>${itemLists[i].amount}</h3>
            </div>
            </div>`
    }

    document.getElementById("lists").innerHTML = `
        <h2>Transactions</h2>${result}
        `;
}

printProfitAndLoss()