
//modal 1
$(document).ready(function() {
    var url = $("#ytPlayer").attr('src');
    $("#exampleModalToggle").on('hide.bs.modal', function() {
        $("#ytPlayer").attr('src', '');
    });
    $("#exampleModalToggle").on('show.bs.modal', function() {
        $("#ytPlayer").attr('src', url);
    });
});
 
//modal2
$(document).ready(function() {
    var url = $("#ytPlayer1").attr('src');
    $("#exampleModalToggle2").on('hide.bs.modal', function() {
        $("#ytPlayer1").attr('src', '');
    });
    $("#exampleModalToggle2").on('show.bs.modal', function() {
        $("#ytPlayer1").attr('src', url);
    });
});

//modal3
$(document).ready(function() {
    var url = $("#ytPlayer2").attr('src');
    $("#exampleModalToggle3").on('hide.bs.modal', function() {
        $("#ytPlayer2").attr('src', '');
    });
    $("#exampleModalToggle3").on('show.bs.modal', function() {
        $("#ytPlayer2").attr('src', url);
    });
});

//modal7
$(document).ready(function() {
    var url = $("#ytPlayer7").attr('src');
    $("#exampleModalToggle7").on('hide.bs.modal', function() {
        $("#ytPlayer7").attr('src', '');
    });
    $("#exampleModalToggle7").on('show.bs.modal', function() {
        $("#ytPlayer7").attr('src', url);
    });
});