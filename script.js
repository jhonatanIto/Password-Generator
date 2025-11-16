const generate = document.getElementById('generate');
const passBox = document.getElementById('passBox');
const deleteButt = document.getElementById('delete');

// Carregar senhas salvas
let passwords = JSON.parse(localStorage.getItem('passwords')) || [];

// Exibir todas as senhas ao iniciar
renderPasswords();

generate.addEventListener("click", () => {
  const newPass = passGenerator(10);

  passwords.push(newPass);
  localStorage.setItem('passwords', JSON.stringify(passwords));

  renderPasswords(); // atualiza a tela
});

// Gerador de senhas
function passGenerator(size) {
  const chars = 'ZXCVBNMASDFGHJKLQWERTYUIOP1234567890zxcvbnmasdfghjklqwertyuiop';
  let password = "";

  for (let i = 0; i < size; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  return password;
}

// Renderizar todas as senhas na tela
function renderPasswords() {
  passBox.innerHTML = ""; // limpa a tela

  passwords.forEach(pass => {
    const div = document.createElement('div');
    div.textContent = pass;
    passBox.appendChild(div);
  });
}


deleteButt.addEventListener('click', () => {
  passwords = [];
  localStorage.setItem('passwords', JSON.stringify(passwords));
  renderPasswords();
  })