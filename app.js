const firebaseConfig = {
  apiKey: "AIzaSyDA7GVds65OCwV20e02F55c-Q1ar4f4pvE",
  authDomain: "salondb-87a5c.firebaseapp.com",
  databaseURL: "https://salondb-87a5c-default-rtdb.firebaseio.com",
  projectId: "salondb-87a5c",
  storageBucket: "salondb-87a5c.firebasestorage.app",
  messagingSenderId: "884454620833",
  appId: "1:884454620833:web:8170c88196d0ee3ae5bae0"
};

firebase.initializeApp(firebaseConfig);
var auth = firebase.auth();
var db = firebase.database();

//signupp
document.getElementById("signupForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  var firstName = document.getElementById("firstName").value.trim();
  var lastName = document.getElementById("lastName").value.trim();
  var email = document.getElementById("signupEmail").value.trim();
  var password = document.getElementById("signupPassword").value;

  if (!firstName || !lastName || !email || !password) {
    alert("Please fill all fields.");
    return;     
  }

  try {
    var user = await auth.createUserWithEmailAndPassword(email, password);
    await db.ref("users/" + user.user.uid).set({
      name: firstName + " " + lastName,
      email: email,
      createdAt: firebase.database.ServerValue.TIMESTAMP
    });
    alert("Signup successful!");
    window.location.href = "login.html";
  } catch (err) {
    alert("Signup failed.");
  }
});

// login
document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Please fill all fields.");
    return;
  }

  try {
    var user = await auth.signInWithEmailAndPassword(email, password);
    var snap = await db.ref("users/" + user.user.uid).once("value");
    var name = snap.val()?.name || "User";
    alert("Welcome back, " + name + "!");
    window.location.href = "index.html";
  } catch (err) {
    alert("Login failed.");
  }
});

//logout
const login = document.getElementById('login');
const signup = document.getElementById('signup');
const logout = document.getElementById('logout');
const logoutbtn = document.getElementById('logoutbtn');


firebase.auth().onAuthStateChanged((user) => {
  if (user) {
    if (login) login.classList.add('d-none');
    if (signup) signup.classList.add('d-none');
    if (logout) logout.classList.remove('d-none');
  } else {

    if (login) login.classList.remove('d-none');
    if (signup) signup.classList.remove('d-none');
    if (logout) logout.classList.add('d-none');

  }
});

if ('logoutBtn') {
  logoutbtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (confirm('Are you sure you want to logout?')) {
      firebase.auth().signOut().then(() => {
        window.location.href = 'login.html';
      }).catch((error) => {
        console.error('Logout Error:', error);
      });
    }
  });
}


document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      alert('Login successful!');
      window.location.href = 'contact.html'; 
    })
    .catch((error) => {
      alert(error.message);
    });
});


// contact 
function contact(){
  event.preventDefault();
  var firstName = document.getElementById("firstName");
  var lastName = document.getElementById("lastName");
  var number = document.getElementById("number");
  var email = document.getElementById("email");
  var message = document.getElementById("message");

  var nameFirst = firstName.value.trim();
  var nameLast = lastName.value.trim();
  var number1 = number.value.trim();
  var userEmail = email.value.trim();
  var userMessage = message.value.trim();
  var obj = {
    firstName: nameFirst,
    lastname: nameLast,
    phoneNumber: number1,
    email: userEmail,
    message: userMessage,
  };
  if(obj !== ""){
    db.ref("user_info/").set({fullObj})
  }
  
else{
  alert("please fill al the fields")
}}