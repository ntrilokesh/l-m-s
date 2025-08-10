import React, { Component } from 'react'
import './App.css';
import { BASEURL, callApi, setSession } from './Api';



class App extends Component {
    constructor() {
        super();
        this.UserRegistration = this.UserRegistration.bind(this);
        this.forgotPassword = this.forgotPassword.bind(this);
        this.signin = this.signin.bind(this);

    }

    ShowSignIn() {
        let popup = document.getElementById("popup");
        let signin = document.getElementById("signin");
        let signup = document.getElementById("signup");
        let popupHeader = document.getElementById("popupHeader");
        popupHeader.innerHTML = "Create New Account";


        signup.style.display = "none";
        signin.style.display = "block";
        popup.style.display = "block";

        Username.value = "";
        Password.value = "";


    }


    ShowSignUp() {

        let popup = document.getElementById("popup");
        let signin = document.getElementById("signin");
        let signup = document.getElementById("signup");
        signup.style.display = "block";
        signin.style.display = "none";
        popup.style.display = "block";

        let fullname = document.getElementById("fullname");
        let email = document.getElementById("email");
        let role = document.getElementById("role");
        let password = document.getElementById("password");
        let confirmpassword = document.getElementById("confirmpassword");
        fullname.value = "";
        email.value = "";
        role.value = "";
        signuppassword.value = "";
        confirmpassword.value = "";

    }


    CloseSignIn(event) {
        if (event.target.id === "popup") {
            let popup = document.getElementById("popup");
            popup.style.display = "none";
        }
    }


    UserRegistration() {
        let fullname = document.getElementById("fullname");
        let email = document.getElementById("email");
        let role = document.getElementById("role");
        let password = document.getElementById("password");
        let confirmpassword = document.getElementById("confirmpassword");

        fullname.style.border = "";
        email.style.border = "";
        role.style.border = "";
        signuppassword.style.border = "";
        confirmpassword.style.border = "";

        if (fullname.value == "") {
            fullname.style.border = "1px solid red";
            fullname.focus();
            return;

        }
        if (email.value == "") {
            email.style.border = "1px solid red";
            email.focus();
            return;

        }
        if (role.value == "") {
            role.style.border = "1px solid red";
            role.focus();
            return;

        }
        if (signuppassword.value == "") {
            signuppassword.style.border = "1px solid red";
            signuppassword.focus();
            return;
        }
        if (confirmpassword.value == "") {
            confirmpassword.style.border = "1px solid red";
            confirmpassword.focus();
            return;
        }

        if (signuppassword.value !== confirmpassword.value) {
            signuppassword.style.border = "1px solid red";
            signuppassword.focus();
            return;

        }


        var data = JSON.stringify({
            "fullname": fullname.value,
            "email": email.value,
            "role": role.value,
            "password": signuppassword.value,
            "confirmpassword": confirmpassword.value
        });


        callApi("POST", "http://localhost:8080/users/signup", data, this.getResponse)




    }

    getResponse(res) {
        let resp = res.split('::');
        alert(resp[1]);
        if (resp[0] === "200") {
            let signin = document.getElementById("signin");
            let signup = document.getElementById("signup");
            signup.style.display = "none";
            signin.style.display = "block";

        }
    }

    forgotPassword() {
        username.style.border = "";

        if (username.value == "") {
            username.style.border = "1px solid red";
            username.focus();
            return;
        }
        let url = "http://localhost:8080/users/forgotpassword/" + username.value;
        callApi("GET", url, "", this.forgotPasswordResponse);



    }

    forgotPasswordResponse(res) {
        let data = res.split('::');

        if (data[0] === "200")
            responsiveDiv.innerHTML = `<br/><br/><label style='color:green'>${data[1]}</label>`;

        else
            responsiveDiv.innerHTML = `<br/><br/><label style='color:red'>${data[1]}</label>`;

    }


    signin() {
        username.style.border = "";
        password.style.border = "";
        responsiveDiv.innerHTML = "";

        if (username.value === "") {
            username.style.border = "1px solid red";
            username.focus();
            return;
        }

        if (password.value === "") {
            password.style.border = "1px solid red";
            password.focus();
            return;
        }

        let data = JSON.stringify({
            email: username.value,
            password: password.value
        });



        callApi("POST", BASEURL + "users/signin", data, this.signinResponse);

    }

    signinResponse(res) {
        let rdata = res.split('::');
        if (rdata[0] === "200") {
            setSession("crsid", rdata[1], 1);
            window.location.replace("/librarydashboard");

        }
        else {
            responsiveDiv.innerHTML = `<br/><br/><label style="color:red">${rdata[1]}</label>`

        }

    }










    render() {

        return (
            <div id="container">

                <div id="popup" onClick={this.CloseSignIn}>

                    <div id="popupWindow">
                        <div id="popupHeader">Login</div>

                        <div id="signin">
                            <label className='usernameLabel'>User name</label>
                            <input type="text" id='username' placeholder='Enter your username'></input><br></br>

                            <label className='passwordLabel'>Password</label>
                            <input type="password" id='password' placeholder='Enter your password'></input><br></br>

                            <div className="forgotPassword"> Forgot  <label onClick={this.forgotPassword}> Password? </label></div>

                            <button className='signinButton' onClick={this.signin} >Sign In</button>
                            <div className='space' id='ack'></div>

                            <div className="div1" id='responsiveDiv'></div>
                            <div className="div2">
                                Don't have an account
                                <label onClick={this.ShowSignUp}> SIGN UP NOW </label>
                            </div>
                        </div>



                        <div id="signup">
                            <label>Full Name*</label>
                            <input type="text" id='fullname' placeholder='Enter your full name'></input>

                            <label>Email*</label>
                            <input type="email" id='email' placeholder='Enter your email'></input>

                            <label>Select Role</label>
                            <select id='role'>
                                <option value='0'>Select your role</option>
                                <option value='1'>Admin</option>
                                <option value='2'>Librarian</option>
                                <option value='3'>User(Student or Mentor)</option>
                            </select><br></br>

                            <label>Password</label>
                            <input type="password" id='signuppassword' placeholder='Enter your password'></input>

                            <label>Confirm Password</label>
                            <input type="password" id='confirmpassword' placeholder='Confirm your password'></input>



                            <button onClick={this.UserRegistration}>Register</button>
                            <div>Already have an account? <span onClick={this.ShowSignIn}>SIGN IN</span></div>

                        </div>

                    </div>

                </div>

                <div id="header">
                    <img className='logo' src='/books.jpg' alt='' />
                    <div className="logoText"><span>LIBRARY MANAGEMENT </span> SYSTEM</div>

                    <img className='signinIcon' src='signin1.png' onClick={this.ShowSignIn} />
                    <label className='signinText' onClick={this.ShowSignIn} >Sign In</label>
                </div>

                <div id="content">

                    <div className="contentText">
                        <span>Welcome to</span> <br />
                        Your Gateway of Knowledge."<br></br>
                        Discover, borrow, and grow — one book at a time.
                    </div>

                </div>






                <div id="bookContainer">

                    Hi, I am a library management system. I am here to help you manage your library efficiently. You can add, update, delete and search for books easily. I also provide you with the option to borrow and return books. I am user-friendly and easy to navigate. I hope you enjoy using me.


                    <div className='card-container'>

                        <div className="card">
                            <img src='/c_programming_book.jpg'></img>
                            <div className="card-content">
                                <h1>C Programming</h1>
                                <p>C programming is the basic fundamental subject for beginners</p>
                                  <button className='card-button' onClick={this.ShowSignIn}>Read More </button>
                            </div>

                        </div>



                        <div className="card">
                            <img src='/java_programming_book.jpg'></img>
                            <div className="card-content">
                                <h1>Java Programming</h1>
                                <p> Java  programming Covers all the fundamental concepts in OOPS for beginners</p>
                                       <button className='card-button' onClick={this.ShowSignIn}>Read More </button>
                            </div>
                        </div>


                        <div className="card">
                            <img src='/javascript_book.jpg'></img>
                            <div className="card-content">
                                <h1>JavaScript</h1>
                                <p>JavaScript is the useful script language for creating Responsive Web Design</p>

                                <button className='card-button' onClick={this.ShowSignIn}>Read More </button>
                            </div>
                        </div>



                    </div>


                </div>
















                <div id="footer">
                    <label className='copyrightText'>Copyright © 2025. All Rights Reserved.</label>
                    <img className='socialmediaIcon' src='/facebook.png' alt='' />
                    <img className='socialmediaIcon' src='/twitter.jpeg' alt='' />
                    <img className='socialmediaIcon' src='/linkedin.png' alt='' />


                </div>

            </div>

        )
    }
}


export default App;
