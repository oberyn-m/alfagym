const CONTATO = typeof CONFIG === 'undefined' ? {} : CONFIG;

function mostrarFeedback(sucesso, texto) {
  const feedbackDiv = document.getElementById('feedback-message');
  feedbackDiv.style.display = 'block';
  feedbackDiv.style.backgroundColor = sucesso ? '#d4edda' : '#f8d7da';
  feedbackDiv.style.color = sucesso ? '#155724' : '#721c24';
  feedbackDiv.style.border = sucesso ? '1px solid #c3e6cb' : '1px solid #f5c6cb';
  feedbackDiv.textContent = texto;
}

async function enviarEmail(event) {
  event.preventDefault();

  if (!CONTATO.CONTACT_EMAIL) {
    mostrarFeedback(false, 'O formulário está temporariamente indisponível. Sua mensagem não foi enviada.');
    return;
  }

  const formulario = document.getElementById('formulario-contato');
  const btn = formulario.querySelector('.btn');
  const valor = id => document.getElementById(id).value;

  btn.disabled = true;
  btn.value = 'Enviando...';
  document.getElementById('feedback-message').style.display = 'none';

  try {
    const resposta = await fetch(`https://formsubmit.co/ajax/${CONTATO.CONTACT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        'Nome': valor('nome'),
        'Telefone': valor('numero'),
        'Email': valor('email'),
        'Mensagem': valor('mensagem'),
        '_template': 'table',
        '_subject': 'Novo Contato - Alfa Gym'
      })
    });
    const dados = await resposta.json();

    // O FormSubmit pode responder 200 com success "false" (ex.: e-mail não ativado)
    if (!resposta.ok || String(dados.success) !== 'true') {
      throw new Error(dados.message || `HTTP ${resposta.status}`);
    }

    mostrarFeedback(true, '✓ E-mail enviado com sucesso! Entraremos em contato em breve.');
    formulario.reset();
  } catch (erro) {
    console.error('Falha ao enviar o formulário:', erro);
    mostrarFeedback(false, '✗ Não foi possível enviar. Tente novamente mais tarde.');
  } finally {
    btn.disabled = false;
    btn.value = 'Enviar';
  }
}

function definirMenu(aberto) {
  document.querySelector('.alternador').classList.toggle('active', aberto);
  document.querySelector('.barra-navegacao ol').classList.toggle('active', aberto);
}

function alternadorBarra() {
  definirMenu(!document.querySelector('.alternador').classList.contains('active'));
}

function fecharMenu() {
  definirMenu(false);
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('year').textContent = new Date().getFullYear();

  if (CONTATO.WHATSAPP) {
    document.querySelectorAll('[data-whatsapp]').forEach(function(link) {
      link.href = `https://wa.me/${CONTATO.WHATSAPP}?text=${encodeURIComponent(link.dataset.whatsapp)}`;
      link.hidden = false;
    });
  }

  window.addEventListener('scroll', function() {
    document.querySelector('.barra-navegacao').classList.toggle('sticky', window.scrollY > 50);
  });
});
