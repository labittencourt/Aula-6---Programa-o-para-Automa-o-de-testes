const users = [
  {
    id: 1,
    nome: 'John Doe',
    email: 'john@example.com',
    senha: '123456',
    expirado: false
  },
  {
    id: 2,
    nome: 'Jane Doe',
    email: 'jane@example.com',
    senha: 'abcdef',
    expirado: true
  }
];

function fazerLogin(email, senha) {
  const user = users.find(u => u.email === email);
  if (!user) {
    return 'Credenciais incorretas';
  }
  if (user.senha !== senha) {
    return 'Credenciais incorretas';
  }
  if (user.expirado) {
    return 'Renove suas credenciais';
  }
  return 'Login realizado com sucesso';
}

// Testes
console.log('Test 1 - Sucesso:', fazerLogin('john@example.com', '123456') === 'Login realizado com sucesso');
console.log('Test 2 - Credencial expirada:', fazerLogin('jane@example.com', 'abcdef') === 'Renove suas credenciais');
console.log('Test 3 - Usuário não encontrado:', fazerLogin('nonexistent@example.com', 'whatever') === 'Credenciais incorretas');
console.log('Test 4 - Senha incorreta:', fazerLogin('john@example.com', 'wrongpass') === 'Credenciais incorretas');
