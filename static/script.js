$(document).ready(function(){
    $('#registerForm').on('submit', function(e){
        e.preventDefault();
        err=0
        if($('#username').val().trim() == '' || $('#password').val() != $('#confirmPassword').val()){
            err = 1;
        }
        else{
            err=0;
        }    
       $.ajax({
            url: '/ajax/registr',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({
                name: $('#username').val(), 
                password: $('#password').val(),
                email: $('#email').val() 
            })
        });
    });
}); 