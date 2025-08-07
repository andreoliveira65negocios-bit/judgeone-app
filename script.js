document.getElementById('judgeone-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const form = document.getElementById('judgeone-form');
  const formData = new FormData(form);

  // ⚠️ Substitua pela URL real do seu webhook do Make
  const webhookURL = 'https://hook.eu2.make.com/SEU_WEBHOOK_AQUI';

  try {
    const response = await fetch(webhookURL, {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      alert('Enviado com sucesso! Aguarde sua avaliação por e-mail.');
      form.reset();
    } else {
      alert('Erro ao enviar. Tente novamente.');
    }
  } catch (error) {
    console.error('Erro no envio:', error);
    alert('Erro técnico. Verifique sua conexão ou fale com o suporte.');
  }
});
