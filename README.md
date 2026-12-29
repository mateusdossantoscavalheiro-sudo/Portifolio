# ⚡ Mateus Cavalheiro — Interactive Telemetry Portfolio (v12.5)

> Portfólio técnico interativo desenvolvido com foco em **TO (Automação & IIoT)**, **APS & Orquestração ISA-95 L4**, **Eficiência Energética (ISO 50001 / ANEEL)**, **TI (Software & Machine Learning)**, **Sistemas Embarcados** e **UI/UX Engineering**.

![HTML5](https://img.shields.io/badge/HTML5-07080B?style=for-the-badge&logo=html5&logoColor=C8FF00)
![CSS3](https://img.shields.io/badge/CSS3-07080B?style=for-the-badge&logo=css3&logoColor=00E5FF)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-07080B?style=for-the-badge&logo=javascript&logoColor=C8FF00)
![i18n](https://img.shields.io/badge/i18n-EN_%7C_PT_%7C_ES_%7C_DE-07080B?style=for-the-badge)

---

## 🎯 Visão Geral

Este repositório hospeda meu portfólio pessoal, projetado como uma interface cinética de telemetria inspirada em painéis industriais e automobilísticos — **100% Vanilla (HTML, CSS e JavaScript)** modularizado, responsivo para **Desktop e Mobile**, sem etapa de build e otimizado para **60 FPS**.

### Principais Recursos
- **Tour Interativo do Ecossistema Viraldi (`02 // ISA-95`, 6 Sistemas)**: Pirâmide ISA-95 em SVG (que vira timeline vertical conectada no mobile) cobrindo **`NEXUS (:8050)`**, **`PRAXIS (:8003)`**, **`VIGILIA (:8000)`**, **`AETHER (:8040)`**, **`VECTIS (:8001)`** e **`DROMOS [IN DEVELOPMENT]`**, com Guided Tour (`01/06`–`06/06`), simulação passo a passo, **7 arestas reais** (sem conexão direta entre `PRAXIS` e `VIGILIA`) e galeria unificada de **9 evidências ao vivo**.
- **Build Log Interativo (`03 // BUILD LOG`)**: Progressão passo a passo de **todos os 7 projetos** (iniciando por `NEXUS // APS`) com linha do tempo animada, entregáveis e imagens de cada etapa + faixa de formação (**SENAI**, **CentroWEG**, **Grand Prix SENAI 2026**).
- **6 Laboratórios Interativos Ao Vivo (`06 // SANDBOX`)**:
  - *Motor MQTT*: Motor industrial interativo **`2D / ISO`** (térmico + vibração + cooler) e **`3D WEBGL` (Three.js on-demand)** com osciloscópio compacto.
  - *Preditor Neural PRAESCIO*: Cenário top-down **Manutentor vs. Monstro** reagindo em tempo real à repetição de ações nos setores + barras MLP.
  - *Fluxo UNS VIGILIA*: Pipeline animado `OPC UA → Edge Gateway → Sparkplug B → OEE & ML` com `RUN`, `MICROSTOP`, `Z-SPIKE` e `DDEATH`.
  - *MES & Célula PRAXIS*: Ordens de produção, robô articulado 6-DOF, esteira **Cam 4** (`OK/NOK`) em **`2D CANVAS` ou `3D WEBGL`**.
  - *CMMS & FMEA AETHER*: Integrado ao **VIGILIA** com **Palco do Ativo em Diagnóstico** (`OPEN`/`IN_PROGRESS`/`CLOSED`), Kanban (limite de 5 cards/coluna), FMEA/RPN e estoque.
  - *EMS & Demanda VECTIS*: Gráfico ao vivo de **3 linhas** (Consumo Real, Projeção 15 min e Limite de Contrato ANEEL REN 1000/2021), **Power Triangle (`P/Q/S`)** com banco de capacitores (`kVAR` + `Auto-Size`), toggle dos 4 ativos (`RUN/IDLE/FAULT/SHED`), `AUTO SHED/RESTORE` e `Peak Spike`.
- **GitHub Live Telemetry (`07 // GITHUB`)**: Feed ao vivo consumindo a API pública do GitHub com cache de 15 minutos em `localStorage` e fallback instantâneo.
- **Áudio V2 (`OFF → SFX → FULL`)**: 71 assinaturas únicas em Web Audio API + música ambient sci-fi estéreo com filtro LFO.
- **Personalização & i18n Completo**: Modo Escuro/Claro, **8 cores de destaque** e **EN (padrão) / PT-BR / ES / DE** com paridade total.

---

## 🚀 Projetos em Destaque

| Projeto | Área | Stack Principal | Status |
| :--- | :--- | :--- | :--- |
| **NEXUS // APS** | ISA-95 L4 & Order Orchestrator (`:8050`) | `FastAPI` `SQLite WAL` `IEC 62264` `PackML ABORT` `Argon2id` | ✅ Completo |
| **Monitoramento de Motor** | IoT & Integração Industrial | `ESP32` `C++` `Java` `MQTT` `HiveMQ` | ✅ Completo |
| **PRAESCIO** | Telemetria & Machine Learning | `Python` `Pygame` `MLP Neural Net` | 🛠️ Em Desenvolvimento |
| **VIGILIA // UNS** | Convergência OT/IT & UNS (`:8000`) | `OPC UA` `Sparkplug B` `Protobuf` `OEE & ML` | ✅ Completo |
| **VECTIS // EMS** | Energia ISO 50001 & ANEEL (`:8001`) | `FastAPI` `SQLite WAL` `MQTT SHED/RESTORE` `kVAR` | ✅ Completo |
| **AETHER // CMMS** | CMMS, FMEA & Confiabilidade (`:8040`) | `FastAPI` `SQLite WAL` `Sparkplug B` `FMEA / RPN` | ✅ Completo |
| **PRAXIS // MES 3D** | MES Level 3 & Digital Twin 3D (`:8003`) | `FastAPI` `C# / .NET 8` `Three.js` `OpenCV` `PackML` | ✅ Completo |

---

## 📂 Estrutura do Repositório

```text
Portifolio/
├── assets/                    # Logos, capas 16:9, miniaturas, provas e certificados
│   ├── nexus/                 # Capa + 5 capturas (Command Deck, .txt v1/v2, Tracker, Advisor, 3x3D)
│   ├── ecosystem/             # 9 evidências reais (Trio Execução + Trinca Energia & Manut.)
│   ├── engine_monitoring/
│   ├── praescio/
│   ├── vigilia/
│   ├── vectis/
│   ├── praxis/
│   ├── aether/
│   └── awards/
├── css/                       # 13 módulos CSS em ordem de cascata preservada
│   ├── tokens.css  base.css  layout.css  projects.css  ecosystem.css
│   ├── buildlog.css  awards.css  skills.css  labs.css  github.css
│   └── contact.css  modals.css  responsive.css
├── js/                        # 18 módulos JS puros (compatível com GitHub Pages e file://)
│   ├── data.js  i18n.js  state.js  audio.js  ui.js  projects.js
│   ├── ecosystem.js  buildlog.js  awards.js  github.js  main.js
│   └── lab-{motor,praescio,vigilia,praxis,praxis-3d,aether,vectis}.js
└── index.html
```

---

## 🛠️ Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/mateusdossantoscavalheiro-sudo/Portifolio.git
   ```
2. Abra `index.html` no navegador ou via **Live Server** no VS Code.

---

## 📬 Contato

- **LinkedIn**: [/in/mateusdosscavalheiro](https://www.linkedin.com/in/mateusdosscavalheiro/)
- **GitHub**: [@mateusdossantoscavalheiro-sudo](https://github.com/mateusdossantoscavalheiro-sudo)
- **E-mail**: [mateusdossantoscavalheiro@gmail.com](mailto:mateusdossantoscavalheiro@gmail.com)
- **Instagram**: [@mattz_cavalheiro](https://www.instagram.com/mattz_cavalheiro/)
