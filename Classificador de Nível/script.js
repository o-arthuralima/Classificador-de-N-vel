// Garante que o DOM esteja pronto antes de anexar o listener
document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('btnClassificar');
    console.log('DOM carregado. Botão encontrado:', !!btn);

    if (!btn) {
        console.error('Botão com id="btnClassificar" não foi encontrado. Verifique o HTML.');
        return;
    }

    btn.addEventListener('click', classificarHeroi);
});

function classificarHeroi() {
    const nomeInput = document.getElementById('nome');
    const xpInput = document.getElementById('xp');
    const resultadoEl = document.getElementById('resultado');

    if (!nomeInput || !xpInput || !resultadoEl) {
        console.error('Inputs ou elemento de resultado não encontrados no DOM.');
        return;
    }

    const nome = nomeInput.value.trim() || '—';
    const xpRaw = xpInput.value.trim();

    // validação simples
    if (xpRaw === '') {
        resultadoEl.innerText = 'Por favor, insira um valor de XP.';
        return;
    }

    const xp = Number(xpRaw);
    if (Number.isNaN(xp)) {
        resultadoEl.innerText = 'XP inválido. Digite um número.';
        return;
    }

    let nivel = '';

    if (xp < 1000) {
        nivel = 'Ferro';
    } else if (xp <= 2000) {
        nivel = 'Bronze';
    } else if (xp <= 5000) {
        nivel = 'Prata';
    } else if (xp <= 7000) {
        nivel = 'Ouro';
    } else if (xp <= 8000) {
        nivel = 'Platina';
    } else if (xp <= 9000) {
        nivel = 'Ascendente';
    } else if (xp <= 10000) {
        nivel = 'Imortal';
    } else {
        nivel = 'Radiante';
    }

    resultadoEl.innerText = `O Herói de nome ${nome} está no nível de ${nivel}`;
    console.log(`Classificado: nome="${nome}", xp=${xp}, nivel="${nivel}"`);
}
