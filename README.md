# Clínica LeFle

Site institucional da Clínica LeFle para quem busca cuidado estético com leveza e precisão.

🌐 **Site:** [https://clinicalefle.vercel.app/](https://clinicalefle.vercel.app/)  
📂 **Repositório:** [github.com/JorgeRamalho/ClinicaLeFLe](https://github.com/JorgeRamalho/ClinicaLeFLe)

## Sobre

A Clínica LeFle apresenta um espaço de cuidado estético para quem quer conhecer a clínica e pedir uma avaliação. A página reúne a apresentação do atendimento, os cuidados de pele, harmonização e bem-estar, e um formulário de contato. A identidade visual usa tons sage e champagne, com tipografia editorial, e o site é estático: funciona no navegador, sem instalação de pacotes.

## Funcionalidades

- Página única com apresentação, texto sobre a clínica e a lista de cuidados
- Menu que abre e fecha em telas menores
- Cabeçalho que muda de estilo durante a rolagem
- Seções que aparecem com animação ao entrar na tela
- Formulário de contato com validação de nome, e-mail, telefone, interesse e mensagem
- Máscara de telefone no formato com DDD enquanto a pessoa digita
- Confirmação na própria página depois do envio (os dados não saem do navegador; não há servidor)
- Botão flutuante do WhatsApp com mensagem pronta para agendar uma avaliação
- Botão para voltar ao topo
- Ano atual no rodapé

## Tecnologias

- HTML
- CSS
- JavaScript
- Google Fonts (Cormorant Garamond e Figtree)

## Como executar

O projeto é um site estático. Não há `package.json` nem dependências para instalar.

```bash
git clone https://github.com/JorgeRamalho/ClinicaLeFLe.git
cd ClinicaLeFLe
```

Abra o arquivo `index.html` no navegador.

Para servir a pasta em um servidor local:

```bash
python3 -m http.server 8000
```

O site abre em `http://localhost:8000`.

## Estrutura do projeto

Há documentação extra em [`docs/`](docs/).

| Pasta ou arquivo | Função |
| --- | --- |
| `index.html` | Página do site |
| `css/` | Estilos: variáveis, base, layout, componentes e animações |
| `js/` | Menu, rolagem, animações e formulário de contato |
| `assets/` | Logo, imagens e ícones |
| `docs/` | Identidade visual e histórico do projeto |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
