# 🌿 Agro IA - Classificador de Doenças Foliares

🔗 **[Acessar a Aplicação Online](https://bfukumori.github.io/fiap-agro-ia)**

O **Agro IA** é uma aplicação web desenvolvida para auxiliar produtores rurais na identificação rápida de fitopatologias (doenças em plantas). Através de Inteligência Artificial e Visão Computacional, o sistema analisa fotos de folhas e as classifica como "Saudáveis" ou "Doentes".

Este projeto é um protótipo focado em **Agricultura 4.0**, buscando facilitar o monitoramento de lavouras e a redução do uso desnecessário de defensivos agrícolas.

---

## ✨ Funcionalidades

- **Reconhecimento via Upload:** Permite o envio de imagens (.jpg, .png) diretamente do dispositivo do usuário.
- **Processamento no Navegador:** A inferência da IA é feita localmente no navegador do usuário garantindo privacidade e velocidade, sem necessidade de enviar fotos para um servidor externo.
- **Feedback Visual:** Interface moderna que apresenta o resultado da análise e a taxa de confiança (acurácia) do modelo.
- **Exportação de Dados:** Geração de relatórios automáticos em formato `.CSV` contendo o histórico de todas as folhas analisadas na sessão.

---

## 🛠️ Tecnologias Utilizadas

- **Teachable Machine (Google):** Treinamento do modelo de aprendizado de máquina (Transfer Learning).
- **TensorFlow.js:** Execução do modelo de IA diretamente no ecossistema web.
- **HTML5:** Estruturação semântica da aplicação.
- **CSS3:** Estilização moderna, responsiva e focada na experiência do usuário (UI/UX).
- **Vanilla JavaScript:** Lógica de interface, manipulação do DOM e geração de arquivos.

---

## 📁 Estrutura do Projeto

O projeto foi modularizado para facilitar a manutenção e a leitura do código:

```text
📦 data
 ┣ 📜 test-data                             # Imagens utilizadas para testar o modelo
 ┣ 📜 tm-model                              # Modelo do Teachable Machine
 ┗ 📜 training-data                         # Imagens utilizadas para treinar o modelo
📦 docs
 ┣ 📜 exportacao_estruturada_de_dados       # CSV com o resultado da análise das imagens teste
 ┗ 📜 relatorio_tecnico                     # Relatório técnico do projeto
📦 src
 ┣ 📜 index.html                            # Estrutura visual da página web
 ┣ 📜 script.js                             # Lógica de integração com a IA e exportação CSV
 ┗ 📜 style.css                             # Regras de design, cores e responsividade
📜 README.md                                # Documentação do projeto
```

---

## 🚀 Como Executar Localmente

1. Faça o clone deste repositório ou baixe os arquivos (ZIP).
2. Coloque os três arquivos (index.html, style.css, script.js) dentro de uma mesma pasta.
3. Como o TensorFlow.js faz requisições externas para carregar o modelo, o ideal é rodar a aplicação através de um servidor local (Live - Server no VS Code, ou python -m http.server).
4. Acesse o localhost no seu navegador.
5. Clique em "Carregar Modelo IA" e aguarde o status mudar para ativo.
6. Faça o upload das imagens de teste e exporte seu relatório!

## 📊 Aplicação no Agronegócio

Este sistema pode ser adaptado e escalado para diversas necessidades do campo:

- **Scouting digital:** Técnicos agrícolas podem usar a ferramenta no celular para avaliações pontuais em campo.
- **Integração com Drones:** O modelo base pode ser adaptado para analisar imagens capturadas via sobrevoo.
- **Histórico de Safra:** Os relatórios em .CSV ajudam a mapear a incidência de pragas ao longo do tempo.
