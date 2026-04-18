const button = document.querySelector("#btn");
button.addEventListener("click", amountPerPerson);

const beTravel = document.querySelector("#travel");
beTravel.addEventListener("click", tavelPerPerson);

function tavelPerPerson(e) {
    e.preventDefault();
    money.style.display = "block";
}

const bePurchases = document.querySelector("#purchases");
bePurchases.addEventListener("click", purchasesPerPerson);

function purchasesPerPerson(e) {
    e.preventDefault();
    andMoney.style.display = "block";
}

function amountPerPerson(e) {
     e.preventDefault();

     const food = document.querySelector("#food").value;
     const household = document.querySelector("#household").value;
     const entertaiment = document.querySelector("#entertaiment").value;
     const unforressen = document.querySelector("#unforressen").value;
     const travel = document.querySelector("#money").value;
     const purchases = document.querySelector("#andMoney").value;
     const people = document.querySelector("#people").value;

    if (food === "" || household === "" || entertaiment === "" || unforressen === "" || people === "" || people <1) {
        Swal.fire({
            icon: "error",
            title: "Error...",
            text: "Please enter your information!",
        });
    }


     let amountFood = food/people;
     amountFood = ~~ amountFood;
     let amountHousehold = household/people;
     amountHousehold = ~~ amountHousehold;
     let amountEntertaiment = entertaiment/people;
     amountEntertaiment = ~~ amountEntertaiment;
     let amountUnforressen = unforressen/people;
     amountUnforressen = ~~ amountUnforressen;
     let amountTreval = ((food * travel) / people) + ((household * travel) / people) + ((entertaiment * travel) / people) + ((unforressen * travel) / people);
     amountTreval = ~~ amountTreval;
     let amountPurchases = ((food * purchases) / people) + ((household * purchases) / people) + ((entertaiment * purchases) / people) + ((unforressen * purchases) / people);
     amountPurchases = ~~ amountPurchases;
     let totalSum = amountFood + amountHousehold + amountEntertaiment + amountUnforressen + amountTreval + amountPurchases; 
     totalSum = ~~ totalSum;

     document.querySelector("#foodPerPerson").textContent = amountFood.toFixed(2);
     document.querySelector("#householdPerPerson").textContent = amountHousehold.toFixed(2);
     document.querySelector("#entertainmentPerPerson").textContent = amountEntertaiment.toFixed(2);
     document.querySelector("#unforressenPerPerson").textContent = amountUnforressen.toFixed(2);
     document.querySelector("#travelPerPerson").textContent = amountTreval.toFixed(2);
     document.querySelector("#purchasesPerPerson").textContent = amountPurchases.toFixed(2);
     document.querySelector("#totalPerPerson").textContent = totalSum.toFixed(2);
}