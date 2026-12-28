# ⚡ Mateus Cavalheiro — Interactive Telemetry Portfolio

> Portfólio técnico interativo desenvolvido com foco em **TO (Automação & IIoT)**, **TI (Software & Machine Learning)**, **Sistemas Embarcados** e **UI/UX Engineering**.

![HTML5](https://img.shields.io/badge/HTML5-07080B?style=for-the-badge&logo=html5&logoColor=C8FF00)
![CSS3](https://img.shields.io/badge/CSS3-07080B?style=for-the-badge&logo=css3&logoColor=00E5FF)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-07080B?style=for-the-badge&logo=javascript&logoColor=C8FF00)
![i18n](https://img.shields.io/badge/i18n-PT_%7C_EN_%7C_ES_%7C_DE-07080B?style=for-the-badge)

---

## 🎯 Visão Geral

Este repositório hospeda meu portfólio pessoal, projetado como uma interface cinética e interativa inspirada em painéis de telemetria de alta precisão — **100% Vanilla (HTML, CSS e JavaScript)**, sem dependências pesadas de build e otimizado para rodar a **60 FPS**.

### Principais Recursos
- **HUD & Identidade Cinética**: Malha vetorial reativa ao cursor em `<canvas>`, tipografia cinética com decodificação em tempo real, cartão 3D interativo e relógio/coordenadas HUD.
- **Terminal Interativo & Command Palette (`Ctrl + K`)**: Navegação rápida por comandos digitados direto no Hero ou via paleta global de atalhos.
- **Vitrine Dupla de Projetos**: Alternância instantânea entre **Cards 3D** (com troca rápida de miniaturas inline) e **Modo Lista com Preview Flutuante**, além de Flashcard detalhada com carrossel e Lightbox em tela cheia.
- **Palco Temático de Premiações & Cofre de Certificados**: Arena interativa dedicada a conquistas profissionais com paleta, formas geométricas e partículas exclusivas de cada premiação (destaque para o **1º Lugar no Grand Prix SENAI de Inovação — Robótica Colaborativa e Automação de Processos**), acompanhada da seção de Licenças & Certificados.
- **Radar & Matriz Conectada de Competências**: Gráfico Radar dinâmico em `<canvas>`, busca em tempo real por habilidade e rastreamento automático de quais projetos aplicam cada tecnologia.
- **Laboratório de Telemetria Ao Vivo (Sandbox)**:
  - *Simulador Motor MQTT*: Controle ao vivo de RPM, carga mecânica e resfriamento com osciloscópio em tempo real e stream de pacotes JSON MQTT.
  - *Preditor Neural PRAESCIO*: Simulação interativa de pesos de Rede Neural (MLP) reagindo aos hábitos do jogador.
  - *Fluxo UNS VIGILIA*: Pipeline interativo `OPC UA → Edge Gateway → MQTT Sparkplug B (Protobuf) → OEE & ML` com seleção de ativos (`cnc_01`, `conveyor_01`, `press_01`, `robot_01`), simulação de eventos (`RUN`, `MICROSTOP`, `Z-SPIKE`, `DDEATH`) e inspeção de payloads em tempo real.
  - *MES & Célula PRAXIS*: Painel de despacho de ordens de produção (`REC-FUR-01`, `REC-USI-01`, `REC-EST-01`) com braço robótico articulado, CNC/Prensa, esteira com sensor óptico **Cam 4** (`OK`/`NOK`), contador de lote, status de conclusão e ponte rápida para inspecionar o mesmo ativo no simulador **VIGILIA**.
  - *CMMS & FMEA AETHER (integrado ao VIGILIA)*: Escuta em tempo real os eventos `MICROSTOP`, `Z-SPIKE` e `DDEATH` disparados no simulador **VIGILIA**, abre automaticamente **MWOs** no Kanban (`OPEN → IN_PROGRESS → CLOSED`), exibe diagnóstico **FMEA/RPN** com checklist técnico e controla estoque crítico de peças com `Restock +2`.
- **Personalização Completa**: Tema Escuro (Carbon) / Claro (Editorial), **4 frequências de cor de destaque** (*Volt*, *Cyan*, *Amber*, *Blue*) e suporte nativo a **4 idiomas** (`PT-BR`, `EN`, `ES`, `DE`) persistidos via `localStorage`.

---

## 🚀 Projetos em Destaque

| Projeto | Área | Stack Principal | Status |
| :--- | :--- | :--- | :--- |
| **Monitoramento de Motor** | IoT & Integração Industrial | `ESP32` `C++` `Java` `MQTT` `HiveMQ` | ✅ Completo |
| **PRAESCIO** | Telemetria & Machine Learning | `Python` `Pygame` `MLP Neural Net` | 🛠️ Em Desenvolvimento |
| **VIGILIA // UNS** | Convergência OT/IT & UNS | `OPC UA` `Sparkplug B` `Protobuf` `OEE & ML` `Digital Twin` | ✅ Completo |
| **PRAXIS // MES 3D** | MES Level 3 & Digital Twin 3D | `FastAPI` `C# / .NET 8` `Three.js` `OpenCV` `PackML` | ✅ Completo |
| **AETHER // CMMS** | CMMS, FMEA & Confiabilidade | `FastAPI` `SQLite WAL` `Sparkplug B` `FMEA / RPN` `Argon2id` | ✅ Completo |

---

## 📂 Estrutura do Repositório

```text
Portifolio/
├── assets/
│   ├── awards/                # Certificados e mídias de premiações (Grand Prix SENAI)
│   ├── logo/                  # Identidade visual e favicon
│   ├── engine_monitoring/     # Miniaturas e documentação PDF do projeto IoT
│   ├── praescio/              # Capturas de tela do projeto PRAESCIO
│   ├── vigilia/               # Capturas de tela do projeto VIGILIA // UNS
│   ├── praxis/                # Capturas de tela do projeto PRAXIS // MES 3D
│   └── aether/                # Capturas de tela do projeto AETHER // CMMS
├── locales/                   # Arquivos de referência de localização (PT, EN, ES, DE)
├── js/                        # Arquitetura modular em JavaScript puro
│   ├── data.js                # Projetos, premiações, certificados e habilidades
│   ├── i18n.js                # Traduções (PT, EN, ES, DE)
│   ├── state.js               # Estado global compartilhado e cache de tema
│   ├── audio.js               # SoundEngine Web Audio API (SFX + Ambient Sci-Fi)
│   ├── ui.js                  # Tema, 8 cores, HUD, spotlight, reveals e pesquisa
│   ├── projects.js            # Vitrine, carrossel (capa + 5), lightbox e Skills Radar
│   ├── awards.js              # Palco Grand Prix SENAI & certificados
│   ├── lab-motor.js           # Sandbox: Motor MQTT + Osciloscópio
│   ├── lab-praescio.js        # Sandbox: Preditor Neural PRAESCIO
│   ├── lab-vigilia.js         # Sandbox: Fluxo UNS VIGILIA
│   ├── lab-praxis.js          # Sandbox: MES & Célula Robótica PRAXIS
│   ├── lab-aether.js          # Sandbox: CMMS & FMEA AETHER (integrado ao VIGILIA)
│   └── main.js                # Boot rápido, modais, switchLabMode e listeners globais
├── index.html                 # Estrutura semântica, seções interativas e modais
├── style.css                  # Tokens de tema/cores, layout responsivo e animações GPU
└── LICENSE                    # Licença do projeto
```

---

## 🛠️ Como Executar Localmente

Nenhuma instalação ou servidor de build é necessário:

1. Clone o repositório:
   ```bash
   git clone https://github.com/mateusdossantoscavalheiro-sudo/Portifolio.git
   ```
2. Abra o arquivo `index.html` diretamente no seu navegador (Firefox, Chrome, Edge) ou utilize a extensão **Live Server** no VS Code.

### Como Adicionar um Novo Projeto
Basta adicionar um novo objeto ao array `projectsData` em `js/data.js` contendo `id`, `category` (`"iot"` ou `"ai"`), `date`, `statusKey`, `tags`, `cover` (opcional), `images` e os blocos de idioma (`pt`, `en`, `es`, `de`). A vitrine, os filtros, o carrossel e o rastreador de habilidades serão atualizados automaticamente.

---

## 📬 Contato

- **LinkedIn**: [/in/mateusdosscavalheiro](https://www.linkedin.com/in/mateusdosscavalheiro/)
- **GitHub**: [@mateusdossantoscavalheiro-sudo](https://github.com/mateusdossantoscavalheiro-sudo)
- **E-mail**: [mateusdossantoscavalheiro@gmail.com](mailto:mateusdossantoscavalheiro@gmail.com)
- **Instagram**: [@mattz_cavalheiro](https://www.instagram.com/mattz_cavalheiro/)
