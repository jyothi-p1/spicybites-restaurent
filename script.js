$("#orderBtn").click(function(){
alert("Welcome to SpicyBite Restaurant!");
});

$("#bookingForm").submit(function(e){
e.preventDefault();
alert("Table Booked Successfully!");
});

$("a").on('click',function(event){

if(this.hash!==""){

event.preventDefault();

var hash=this.hash;

$('html,body').animate({
scrollTop:$(hash).offset().top
},800);

}

});