const generate = document.getElementById('generate')
const passBox = document.getElementById('passBox')
let numbs = 0;

generate.addEventListener("click", function() {
  let password = document.createElement('div');

  password.innerHTML = passGenerator(10);
  password.id = numbs
  numbs += 1 ;
  passBox.appendChild(password)
})

function passGenerator(size){
  const chars = 'ZXCVBNMASDFGHJKLQWERTYUIOP1234567890zxcvbnmasdfghjklqwertyuiop'
  let password = ""

  for (let i = 0; i< size; i++){
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}

