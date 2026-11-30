$(document).ready(function() {
    $(".vierkant").click(function() {
        $(".w3-red").hide(); // Punt toegevoegd
    });

    $(".vierkant").dblclick(function() {
        $(this).removeClass("w3-blue").addClass("w3-pink");
    });

    $("#showAll").click(function() {
        $(".vierkant").show();
    });

    $(".rechthoek").dblclick(function() {
        $(this).removeClass("w3-yellow w3-green").addClass("w3-purple");
    });
});