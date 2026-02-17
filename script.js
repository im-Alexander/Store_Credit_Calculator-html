// user defined variables
var numberOfPlayers;
var entryCost;
var everybodyGets;
var totalPoints;
var percentage;
var playerPoints;

// calculated variables
var totalStoreCredit;
var storeCreditReserved;
var storeCreditPerPoint;
var storeCreditReceived;

function update(){
    numberOfPlayers = new Number( document.getElementById("numberOfPlayers").value);
    entryCost = new Number( document.getElementById("entryCost").value);
    everybodyGets = new Number( document.getElementById("everybodyGets").value);
    totalPoints = new Number( document.getElementById("totalPoints").value);
    percentage = new Number( document.getElementById("percentage").value);
    playerPoints = new Number( document.getElementById("playerPoints").value);

    totalStoreCredit = numberOfPlayers * entryCost;
    storeCreditReserved = everybodyGets * numberOfPlayers;
    storeCreditPerPoint = (totalStoreCredit - storeCreditReserved) / totalPoints;

    storeCreditReceived = ((playerPoints * storeCreditPerPoint) + everybodyGets) * (percentage / 100);

    document.getElementById("totalStoreCreditValue").textContent = "$" + totalStoreCredit;
    document.getElementById("storeCreditReservedValue").textContent = "$" + storeCreditReserved;
    document.getElementById("storeCreditPerPointValue").textContent = "$" + storeCreditPerPoint.toFixed(2);
    document.getElementById("storeCreditReceivedValue").textContent = "$" + storeCreditReceived.toFixed(2);
}

function updateList(){
    const listElement = document.createElement("p");
    listElement.textContent = playerPoints + " points @ " + percentage + "% = $" + storeCreditReceived.toFixed(2);
    listDiv.appendChild(listElement);
    document.getElementById("listDiv").style.visibility = "visible";
}

function clearList(){
    document.getElementById("listDiv").textContent = "";
    document.getElementById("listDiv").style.visibility = "hidden";
}