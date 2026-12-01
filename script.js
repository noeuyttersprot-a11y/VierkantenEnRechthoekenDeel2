$(document).ready(function() {

    // Knop bovenaan: alles weer zichtbaar maken
    $("#showAll").click(function() {
        $(".vierkant, .rechthoek").show();
    });

    // 1. Click me: rood -> oranje
    $("#opdracht1").click(function() {
        $(this).removeClass("w3-red").addClass("w3-orange");
    });

    // 2. Doubleclick me: blauw -> roze
    $("#opdracht2").dblclick(function() {
        $(this).removeClass("w3-blue").addClass("w3-pink");
    });

    // 3. Hover me: paars bij erop, terug groen bij verlaten
    $("#opdracht3").hover(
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
    $("#opdracht4").mouseenter(function() {
        $(this).removeClass("w3-yellow").addClass("w3-black");
    });

    // 5. Fill me: vervang tekst door 'goede dag!'
    $("#opdracht5").click(function() {
        $(this).text("goede dag!");
    });

    // 6. Read me: toon tekst in een alert-box
    $("#opdracht6").click(function() {
        let tekst = $(this).text();
        alert(tekst);
    });

    // 7. Hide me: laat de groene rechthoek verdwijnen
    $("#opdracht7").click(function() {
        $(this).hide();
    });

    // 8. Move me: verplaats de gele rechthoek
    $("#opdracht8").click(function() {
        $(this).animate({ left: "+=50px" });
    });

    // 9. Fill with random color: geef een willekeurige kleur
    $("#opdracht9").click(function() {
        // Genereer een willekeurige hex-kleurcode zoals #a3f10c
        let randomKleur = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
        $(this).css("background-color", randomKleur);
    });

    // 10. Fill with AJAX: placeholder voor volgende week
    $("#opdracht10").click(function() {
        $(this).text("come and see next week ;-)");
    });

});