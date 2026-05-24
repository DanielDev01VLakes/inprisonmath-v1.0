
const firebaseConfig = {
  apiKey: "AIzaSyByqwbk63Qxd2JM1qec_C6P3W8q1SJVqyE",
  authDomain: "inprisonmath.firebaseapp.com",
  projectId: "inprisonmath",
  storageBucket: "inprisonmath.firebasestorage.app",
  messagingSenderId: "864452968662",
  appId: "1:864452968662:web:d09552993d47484db78977"
};



firebase.initializeApp(firebaseConfig);

const database =
firebase.database();

console.log(
'Firebase conectado com sucesso!'
);