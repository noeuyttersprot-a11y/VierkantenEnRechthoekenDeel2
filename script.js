$(".vierkant").click(function() {
    $(this).hide("w3-red");
})
$(".vierkant").dblclick(function() {
    $(this).removeClass("w3-blue").addClass("w3-pink");
})
$("#showAll").click(function() { // een click-event voor #showAll
    $(".vierkant").show(); // alle element met .vierkant worden zichtbaar
});

$(".rechthoek").dblclick(function(){
	// in het geval dat we bedoelen: de rechthoek waar wordt opgeklikt
$(this).removeClass("w3-yellow w3-green").addClass("w3-purple")

       // in het geval dat we bedoelen: alle rechthoeken
	//$(".rechthoek").removeClass("w3-yellow w3-green").addClass("w3-purple")
});
