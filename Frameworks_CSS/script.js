const form = document.getElementById('formMedia');
const resultado = document.getElementById('resultado');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nota1 = document.getElementById('nota1');
  const nota2 = document.getElementById('nota2');
  let valido = true;

  [nota1, nota2].forEach(function (campo) {
    const valor = parseFloat(campo.value);
    if (campo.value === '' || isNaN(valor) || valor < 0 || valor > 10) {
      campo.classList.add('is-invalid');
      valido = false;
    } else {
      campo.classList.remove('is-invalid');
    }
  });

  if (!valido) {
    resultado.innerHTML = '';
    return;
  }

  const media = (parseFloat(nota1.value) + parseFloat(nota2.value)) / 2;
  let situacao, classe;

  if (media >= 7) {
    situacao = 'Aprovado';
    classe = 'alert-success';
  } else if (media >= 5) {
    situacao = 'Recuperação';
    classe = 'alert-warning';
  } else {
    situacao = 'Reprovado';
    classe = 'alert-danger';
  }

  resultado.innerHTML =
    '<div class="alert ' + classe + '" role="alert">' +
    'Média: <strong>' + media.toFixed(2) + '</strong> — ' + situacao +
    '</div>';
});
