# Hudson Coelho — Desenvolvedor em Formação (Python e SQL)

Portfólio pessoal desenvolvido em HTML, CSS e JavaScript, com temática inspirada no universo de Naruto para apresentar habilidades técnicas, projetos desenvolvidos e recursos interativos de front-end.

Aplicação publicada em: [hudsoncoelho.vercel.app](https://hudsoncoelho.vercel.app)

![Visual do card principal do portfólio](Portfolio/img/perfil.jpg)

## Sobre

Sou estudante de Análise e Desenvolvimento de Sistemas (ADS), com foco em Python e SQL, em busca da minha primeira oportunidade como desenvolvedor júnior ou em suporte técnico, em Divinópolis-MG ou em regime remoto. Construí este portfólio para reunir meus projetos práticos de desenvolvimento web, desktop e integração com banco de dados e APIs.

Principais funcionalidades implementadas na página:

- Barra de navegação fixa com rolagem suave entre seções.
- Cartão de perfil (Databook) com dados gerais, links sociais e gráfico pentagonal de habilidades em SVG.
- Seção de habilidades filtráveis por categoria (elementos de chakra).
- Sistema de pontuação e progressão baseado nos projetos concluídos.
- Catálogo de projetos com filtros por status e nível, além de galeria de imagens ampliável.
- Quiz interativo em 3 etapas com barra de progresso para identificação de perfil técnico.
- Área interativa com cronômetro de foco, ações de DOM e atalho de contato.
- Integração com a API REST `dattebayo-api` (com cache local) para consulta aleatória de personagens.
- Efeito visual de olhos Sharingan que acompanham o cursor, com botão para ativar ou desativar.
- Controle de reprodução de áudio de fundo e layout responsivo para desktop, tablet e celular.

## Tecnologias e habilidades

**Utilizadas neste portfólio:**
- Front-end: HTML5, CSS3 (Flexbox, Grid e animações) e JavaScript (Vanilla)
- Integrações: REST API (`dattebayo-api`)
- Versionamento e hospedagem: Git, GitHub e Vercel

**Aplicadas nos projetos apresentados:**
- Linguagens e frameworks: Python, Flask, JavaScript, Node.js e Express
- Banco de dados: SQL (SQLite e MySQL)
- Outros recursos: Docker, controle de versão com Git e integração com APIs de IA

## Projetos

- **MiauCare IA**: Sistema de saúde e nutrição felina em Python e Flask com chatbot veterinário que utiliza a API do Google Gemini junto com RAG local (SQLite FTS5/BM25), além de prontuário digital, cartão de vacinas e gestão de exames em PDF.
  - Deploy: [miaucareia.onrender.com](https://miaucareia.onrender.com)
  - Repositório: [github.com/HudsonCoelho/MiauCareIA](https://github.com/HudsonCoelho/MiauCareIA)

- **Estilo Único ERP / PDV (Operação Loja Digital)**: Sistema de gestão comercial e frente de caixa (PDV) em Python, Flask, Waitress e SQLite, com operação offline em rede local, estoque por grade, múltiplos meios de pagamento, relatórios de curva ABC e backup automático.
  - Repositório: [github.com/HudsonCoelho/loja_digital](https://github.com/HudsonCoelho/loja_digital)

- **Missão de Estoque**: Sistema web de controle de estoque desenvolvido com HTML, CSS, JavaScript, Node.js, Express e MySQL para gerenciamento de entradas, saídas e registros.
  - Repositório: [github.com/HudsonCoelho/estoque-web](https://github.com/HudsonCoelho/estoque-web)

- **Patrulha de Estacionamento**: Aplicação desktop em Python, Tkinter e SQLite voltada para o controle de vagas e fluxo de veículos.

- **Operação FarmaFácil**: Portal farmacêutico estático em HTML, CSS e JavaScript com 9 páginas integradas (cadastro, login, estoque, telemedicina e acompanhamento de pedidos).
  - Repositório: [github.com/HudsonCoelho/Farma-Facil](https://github.com/HudsonCoelho/Farma-Facil)

## Como executar localmente

1. Clone o repositório:

```bash
git clone https://github.com/HudsonCoelho/portfolio.git
```

2. Acesse a pasta do projeto:

```bash
cd portfolio/Portfolio
```

3. Abra o arquivo `index.html` diretamente no navegador ou execute com a extensão **Live Server** no VS Code.

## Deploy

O deploy contínuo está configurado na plataforma Vercel, integrado ao repositório no GitHub.

- Link em produção: [https://hudsoncoelho.vercel.app](https://hudsoncoelho.vercel.app)

## Contato

- GitHub: [github.com/HudsonCoelho](https://github.com/HudsonCoelho)

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
