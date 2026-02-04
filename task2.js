function validateform(){
    let name=document.getElementById("name").value;
    let password=document.getElementById("password").value;
    let confpassword=document.getElementById("confpassword").value;
    let email=document.getElementById("email").value;
    let number=document.getElementById("number").value;

    if(name==""){
        alert("Username cannot be empty");
        return false;
    }
    if(password==""){
        alert("Password cannot be empty");
        return false;
    }
    if(password.length<6)
    {
        alert(" Password must be at least 6 characters long.");
        return false;
    }
    if(password !== confpassword)
    {
        alert(" Password and Confirm Password must be the same.");
        return false;
    }
    var validemail=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(validemail))
    {
        alert("Email must be in a valid format.");
        return false;
    }
    if(number=="")
    {
        alert("Mobile number must contain exactly 10 digits.");
        return false;
    }
    var validnumber=/^[0-9]{10}$/;
    if(!number.match(validnumber))
    {
        alert("Mobile number must contain exactly 10 digits");
        return false;
    }
    alert("Form submitted successfully");
    return true;
}