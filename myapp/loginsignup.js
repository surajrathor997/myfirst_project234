// strat signup_frm and signup_btn conding

var signup_frm = document.getElementById("signup_frm");

signup_frm.onsubmit = function(){
    var user = btoa(document.getElementById("username").value);
    var email = btoa(document.getElementById("email").value);
    var phone = btoa(document.getElementById("phone").value);
    var pass = btoa(document.getElementById("password").value);

    alert(user);

    var user_object_data = {username:user,email:email,phone:phone,password:pass};
    var user_tex_data = JSON.stringify(user_object_data);


    if(user != "" && email != "" && phone != "" && pass != ""){
        
        localStorage.setItem(email,user_tex_data);

        
        var signup_btn = document.getElementById("signup_btn");
        signup_btn.style.background = "blue";
        signup_btn.innerHTML = " <img src='sg.svg' width='20px' height='20px'> Signup Successfull";
        setTimeout(() => {
            signup_btn.style.background = "linear-gradient(to right, #f80759, #bc4e9c)";
            signup_btn.innerHTML = "Sign up";
            signup_frm.reset();

            
        }, 3000);

        return false;
        // sessionStorage.setItem(email,user_tex_data)
    }

}
// End signup_frm and signup_btn conding

// start email validation coding 

var email_input = document.getElementById("email")
email_input.onchange = function(){
    
    var email = btoa(document.getElementById("email").value);
    var email_notice = document.getElementById("email_notice");
    var signup_btn = document.getElementById("signup_btn");
    if(localStorage.getItem(email) != null ){
        email_notice.style.display = "block";
        email_input.style.borderBottomColor = "red";
        signup_btn.disabled = true;
        signup_btn.style.background = "#ccc"


        email_input.onclick = function(){
            email_input.value = "";
            email_input.style.borderBottomColor = "#ccc";
            email_notice.style.display = "none";
            signup_btn.disabled = false;
            signup_btn.style.background = "linear-gradient(to right, #f80759, #bc4e9c)";

        }


    }

}
//End  Email validation coding

// start login page coding
 var login_frm = document.getElementById("login_frm");
 
 login_frm.onsubmit = function(){
    var email = document.getElementById("login_email");
    var password = document.getElementById("login_password");
    var login_password_war = document.getElementById("login_password_warning");
    var login_email_war = document.getElementById("login_email_warning");
    
     if (localStorage.getItem(btoa(email.value)) == null){
        login_email_war.style.display = "block";
        email.style.borderBottomColor = "red";

        email.onclick = function(){
            email.value = "";
            login_email_war.style.display = "none";
            email.style.borderBottomColor = "#ccc";

        }
     }
     else{
        var text_data = localStorage.getItem(btoa(email.value));
        var obj_data = JSON.parse(text_data);
        var correct_email = obj_data.email;
        var correct_password = obj_data.password;

        if(btoa(email.value) == correct_email){
            if(btoa(password.value) == correct_password){
                // alert("login success");
                sessionStorage.setItem("user",btoa(email.value));
                location.replace("profile.html");
            }
            else{
                login_password_war.style.display = "block"
                password.style.borderBottomColor = "red";

                password.onclick = function(){
                    // password.value = "";
                    login_password_war.style.display = "none";
                    password.style.borderBottomColor = "#ccc";
        
                }

            }
        }
     }

     return false;
 }

// localStorage.clear();

// End login page coding
