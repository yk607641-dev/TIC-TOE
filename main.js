const td = document.querySelectorAll("td"); // 1.step first is get the element
// console.log("js.connected");
const button = document.querySelector('button');
let gameOver = false;

let currentplayer = "x"; // 
let board = ["", "", "", "", "", "", "", "", ""]; 


td.forEach((td) => { //2.step after getting elements we apply  foreach to columns
    td.addEventListener("click", (e) => { // 5.then we aad event listner
        if (gameOver) return;
        if (board[e.target.id]) {  // 4. yaha se board ka pta chlega array m konsi value h ya nhi
         alert("THE cell is already selected")
            return;
        }
         board[e.target.id] = currentplayer; // yaha se hamre array m value aayegi


        if (currentplayer === "x") { //3. then we show our x and zero on screen
            td.innerHTML = "x"; 
            currentplayer = "O";
        } else {
            td.innerHTML = "O";
            currentplayer = "x";
        }

        // Yahan board update karna hai (tu khud kar 😎)
        

if (winnerCheck()) {
    return;
}

if (!board.includes("")) {
    alert(" Match is Draw");
}
    });
});

function winnerCheck(){
    const winningCombinations = [ // 7 step winner check ke liye
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

    for(let combinations of winningCombinations){
         const first = board[combinations[0]];
         const second = board[combinations[1]];
        const third = board[combinations[2]];
        if(first!="" && first === second && second === third){
               gameOver = true;
            alert(`PLAYER ${first} Has won The Match`)
            return true;
         

        }
        
      
       
    }
return false}
button.addEventListener("click", () => {
    td.forEach((cell) => {
        cell.innerHTML = "";
    });
    board = ["", "", "", "", "", "", "", "", ""];

  currentplayer="x"
  gameOver = false;
});