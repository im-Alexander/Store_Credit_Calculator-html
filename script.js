$(".calculateBtn").on("click", function () {

    let topCut = new Number( $("#topCut").val());                    // top cut
    let totalPrizePool = new Number( $("#totalPrizePool").val());    // total prize pool
    let everybodyGets = new Number($("#everybodyGets").val());      // everybody gets
    let totalPoints = new Number($("#totalPoints").val());          // total points
    let highestScore = new Number($("#highestScore").val());        // highest score
    let percentage = new Number($("#percentage").val());            // percentage for the players

    let storeCreditReserved = everybodyGets * topCut;
    let newPrizePool = ((totalPrizePool * percentage) / 100) - storeCreditReserved;

    var displayList = "<ul>";

    for (var i = highestScore; i >= 0; i--) {
        let creditEarned = ((newPrizePool / totalPoints) * i) + everybodyGets;
        creditEarned = creditEarned.toFixed(2);

        displayList = displayList + "<li>" + i + " points = $" + creditEarned + "</li>";
    }

    displayList = displayList + "</ul>";

    $(".listDiv").html(displayList);
    $(".listDiv").removeClass("hidden");
});