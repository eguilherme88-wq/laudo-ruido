# Partner — Laudo de Ruído Externo

Sistema web para elaboração de laudos de ruído ambiental externo, conforme a **Resolução CONAMA nº 01/1990** e a **ABNT NBR 10151:2019**.

© Partner Sistemas Modulares. Todos os direitos reservados.

## Funcionalidades
- **Login com usuário e senha.** No primeiro acesso, você cria o Administrador. As senhas são guardadas com PBKDF2-SHA-256.
- **Matriz de acesso** por módulo (acessar, criar, editar, excluir):
  - o **Administrador** acessa tudo e altera o acesso de todos;
  - o **Master** só gerencia usuários de nível **Usuário**.
- **Reconhecimento facial ou digital** (WebAuthn): Windows Hello, Face ID ou a digital do Android, verificado no próprio aparelho.
- **Cadastros:**
  - **Zoneamento:** os limites RLAeq vêm da NBR 10151:2019 e podem ser ajustados conforme a lei municipal.
  - **Empresas.**
  - **Cadastros gerais:** equipamentos, com certificados e validade da calibração, e responsáveis técnicos.
- **Laudo:**
  - pontos de medição diurnos e noturnos, com LAeq total e residual e LAFmax;
  - correção pelo som residual: diferença menor que 3 dB dá resultado inconclusivo; de 3 a 15 dB, subtração logarítmica; acima de 15 dB, o específico é igual ao total;
  - ajustes de +5 dB para som tonal ou impulsivo (método detalhado);
  - arredondamento feito só na comparação com o limite;
  - avisos para calibração vencida, verificação do calibrador com diferença maior que 0,5 dB e vento acima de 5 m/s.
- **Relatório em PDF** com logomarca própria, fotos, croqui, resultados e conclusão automática ou manual.
- **Interface:** menu lateral retrátil, tema claro e escuro, tela cheia e layout para celular.
- **Configurações:** logomarca do sistema, logomarca dos relatórios, troca de senha e cópia de segurança (exportar e restaurar).
- **Auditoria (somente Administrador):**
  - registra entradas, tentativas recusadas e saídas;
  - registra inclusões, alterações (campo a campo, com o valor antigo e o novo) e exclusões de cadastros, laudos e usuários;
  - registra mudanças de acesso, relatórios gerados, logomarcas, reconhecimento facial e cópias de segurança;
  - tem filtros e exportação em CSV; os registros não podem ser editados nem apagados.

## Dados
Por enquanto, os dados ficam no navegador de cada aparelho (IndexedDB). Use **Configurações → Cópia de segurança** para guardar os dados ou levá-los a outro aparelho. A camada `BD` do código isola o armazenamento, para facilitar a ligação futura a um banco na nuvem (por exemplo, Firebase).

O reconhecimento facial exige um endereço seguro (https), como o GitHub Pages.

## Instalar como aplicativo
O sistema é um aplicativo web (PWA). Para instalar, use o botão **Instalar aplicativo** na tela de acesso ou no topo:
- **Windows, Linux e macOS (Chrome ou Edge) e Android:** o próprio navegador mostra o instalador.
- **iPhone e iPad (Safari):** toque em Compartilhar e depois em **Adicionar à Tela de Início**.
- **Safari no Mac:** menu Arquivo → **Adicionar ao Dock**.

Depois de instalado, o botão some.

O app é isolado dos outros apps do mesmo endereço (Contratos, Área de Trabalho): tem ID próprio (`?app=partner-laudo-ruido`), service worker restrito à pasta `/laudo-ruido/` e cache com prefixo `partner-laudo-ruido-`.
