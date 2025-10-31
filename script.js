document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container-principal');
    const textoPrincipal = document.getElementById('texto-principal');
    const controles = document.getElementById('controles');
    const btnReset = document.getElementById('btn-reset');

    // Estado inicial para o reset
    const estadoInicial = {
        bgColor: container.style.backgroundColor,
        border: container.style.border,
        borderRadius: container.style.borderRadius,
        boxShadow: container.style.boxShadow,
        textColor: textoPrincipal.style.color,
        textShadow: textoPrincipal.style.textShadow,
        content: textoPrincipal.textContent
    };

    // Função principal para manipular cliques nos botões
    controles.addEventListener('click', (event) => {
        const target = event.target;

        // 1. Botões de Cor de Fundo
        if (target.classList.contains('btn-cor')) {
            const novaCor = target.getAttribute('data-cor');
            container.style.backgroundColor = novaCor;
        }

        // 2. Botões de Borda
        else if (target.classList.contains('btn-borda')) {
            const novaBorda = target.getAttribute('data-borda');
            container.style.border = novaBorda;
        }

        // 3. Botões de Raio da Borda
        else if (target.classList.contains('btn-raio')) {
            const novoRaio = target.getAttribute('data-raio');
            container.style.borderRadius = novoRaio;
        }

        // 4. Botões de Sombra
        else if (target.classList.contains('btn-sombra')) {
            const novaSombra = target.getAttribute('data-sombra');
            container.style.boxShadow = novaSombra;
        }

        // 5. Botões de Efeito de Texto (Cor/Sombra)
        else if (target.classList.contains('btn-texto')) {
            const cor = target.getAttribute('data-texto-cor');
            const sombra = target.getAttribute('data-texto-sombra');
            textoPrincipal.style.color = cor;
            textoPrincipal.style.textShadow = sombra;
        }

        // 6. Botões de Conteúdo de Texto
        else if (target.classList.contains('btn-texto-conteudo')) {
            const novoConteudo = target.getAttribute('data-conteudo');
            textoPrincipal.textContent = novoConteudo;
        }

        // 7. Botão de Reset
        else if (target.id === 'btn-reset') {
            // Aplica os estilos iniciais
            container.style.backgroundColor = 'white';
            container.style.border = '2px solid #3498db';
            container.style.borderRadius = '8px';
            container.style.boxShadow = '3px 3px 10px rgba(0, 0, 0, 0.2)';
            
            textoPrincipal.style.color = '#34495e';
            textoPrincipal.style.textShadow = 'none';
            textoPrincipal.textContent = 'Clique nos botões para mudar minha cor, tamanho, borda e muito mais!';
        }
    });
});