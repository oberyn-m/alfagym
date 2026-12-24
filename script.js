const CONTATO = typeof CONFIG === 'undefined' ? {} : CONFIG;

function mostrarFeedback(sucesso, texto) {
  const feedback = document.getElementById('feedback-message');
  feedback.className = sucesso ? 'sucesso' : 'erro';
  feedback.textContent = texto;
  feedback.hidden = false;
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
  document.getElementById('feedback-message').hidden = true;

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
    btn.value = 'Enviar mensagem';
  }
}

function ativarWhatsapp(raiz) {
  if (!CONTATO.WHATSAPP) return;

  raiz.querySelectorAll('[data-whatsapp]').forEach(function(link) {
    link.href = `https://wa.me/${CONTATO.WHATSAPP}?text=${encodeURIComponent(link.dataset.whatsapp)}`;
    link.hidden = false;
  });
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('year').textContent = new Date().getFullYear();

  ativarWhatsapp(document);
});
