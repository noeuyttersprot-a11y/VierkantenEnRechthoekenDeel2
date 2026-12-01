$(document).ready(function() {

    // Knop bovenaan: alles weer zichtbaar maken
    $("#showAll").click(function() {
        $(".vierkant, .rechthoek").show();
    });

    // 1. Click me: rood -> oranje
    $("#V1").click(function() {
        $(this).removeClass("w3-red").addClass("w3-orange");
    });

    // 2. Doubleclick me: blauw -> roze
    $("#V2").dblclick(function() {
        $(this).removeClass("w3-blue").addClass("w3-pink");
    });

    // 3. Hover me: paars bij erop, terug groen bij verlaten
    $("#V3").hover(
        function() {
            // Muis komt erop
            $(this).removeClass("w3-green").addClass("w3-purple");
        },
        function() {
            // Muis verlaat het vierkant
            $(this).removeClass("w3-purple").addClass("w3-green");
        }
    );

    // 4. Mouse enter me: wordt zwart en blijft zwart
    $("#V4").mouseenter(function() {
        $(this).removeClass("w3-yellow").addClass("w3-black");
    });

    // 5. Fill me: vervang tekst door 'goede dag!'
    $("#R1").click(function() {
        $(this).text("goede dag!");
    });

    // 6. Read me: toon tekst in een alert-box
    $("#R2").click(function() {
        let tekst = $(this).text();
        alert(tekst);
    });

    // 7. Hide me: laat de groene rechthoek verdwijnen
    $("#R3").click(function() {
        $(this).hide();
    });

    // 8. Move me: verplaats de gele rechthoek
    $("#R4").click(function() {
        $(this).animate({ left: "+=50px" });
    });

    // 9. Fill with random color: geef een willekeurige kleur
    $("#V5").click(function() {
         $(this).addClass("w3-teal");
    });

    // 10. Fill with AJAX: placeholder voor volgende week
    $("#R5").click(function() {
        $(this).text("come and see next week ;-)");
    });

});