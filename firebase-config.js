const firebaseConfig = {
  apiKey: "AIzaSyCatpN8QhLOeBnEIdk3BqstwE8T4AC_fPk",
  authDomain: "mymensingh-strangers-chat.firebaseapp.com",
  databaseURL: "https://mymensingh-strangers-chat-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "mymensingh-strangers-chat",
  storageBucket: "mymensingh-strangers-chat.firebasestorage.app",
  messagingSenderId: "1064410744978",
  appId: "1:1064410744978:web:939f640f64e7b3db747e4b"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.database();
