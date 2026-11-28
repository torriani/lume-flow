# Instalar e configurar o LumeFlow — comece aqui

Não precisa programar, usar Terminal, instalar Whisper, ter conta ou pagar uma assinatura. O aplicativo já inclui o motor e os modelos de voz.

## 1. Confira seu Mac

Clique na maçã  → **Sobre Este Mac**.

| O que aparece | O que fazer |
|---|---|
| Chip Apple M1, M2, M3, M4, M5 ou posterior; macOS 14 ou superior | Use o download abaixo. |
| Processador Intel | Não baixe este ZIP. A 0.3.3 ainda não tem pacote Intel publicado. [Versões antigas](https://github.com/torriani/lume-flow/releases) não incluem todas as correções. |
| Windows ou Linux | Este instalador não funciona nesses sistemas. |
| macOS anterior ao 14 | Esta versão exige macOS 14 ou superior. |

Reserve cerca de **2 GB livres para baixar e extrair**, além do espaço para suas gravações. O ZIP tem aproximadamente 633 MB.

## 2. Baixe o aplicativo pronto

### [⬇ Baixar LumeFlow 0.3.3 para Mac Apple Silicon](https://github.com/torriani/lume-flow/releases/download/v0.3.3-preview.1/LumeFlow-0.3.3-mac-arm64.zip)

Se o link não abrir, entre na [página da versão](https://github.com/torriani/lume-flow/releases/tag/v0.3.3-preview.1), abra **Assets** e clique em **LumeFlow-0.3.3-mac-arm64.zip**. Não baixe “Source code”: aquilo é o código para desenvolvedores.

## 3. Coloque em Aplicativos

1. Abra o **Finder → Downloads**.
2. Dê dois cliques no ZIP. Aguarde aparecer **LumeFlow.app** (o Finder pode mostrar apenas “LumeFlow”).
3. Arraste o aplicativo para **Aplicativos**, na barra lateral do Finder.
4. Abra **Aplicativos → LumeFlow** com dois cliques.

Se já tiver uma versão antiga, encerre-a pelo menu do LumeFlow → **Sair** antes de substituir. Substitua somente o aplicativo; não apague a pasta de dados. Depois abra a cópia que está em Aplicativos.

## 4. Se o macOS bloquear a abertura

Esta é uma **prévia experimental, sem notarização Apple**. Se aparecer um aviso de desenvolvedor não verificado e você decidir abrir o pacote oficial:

1. Tente abrir o LumeFlow uma vez.
2. Vá a **Ajustes do Sistema → Privacidade e Segurança**.
3. Procure o aviso sobre LumeFlow e clique em **Abrir Mesmo Assim**.
4. Confirme a abertura e autentique no próprio Mac, se solicitado.

Os nomes podem variar conforme o macOS. [Orientação oficial da Apple](https://support.apple.com/pt-br/102445). Não desative o Gatekeeper ou outras proteções globais. Se a mensagem disser que o arquivo está danificado ou contém malware, não force a abertura: baixe novamente da release oficial e informe o erro ao projeto.

## 5. Autorize o microfone

1. Abra **Preferências** dentro do LumeFlow. Se a janela estiver escondida, procure o ícone do aplicativo na barra superior do Mac.
2. Clique em **Permitir microfone**.
3. No pedido do macOS, clique em **Permitir**.
4. Confira se aparece **Microfone: autorizado**.

Se não aparecer um pedido, confira **Ajustes do Sistema → Privacidade e Segurança → Microfone → LumeFlow**. A chave deve estar ligada. Se estiver negada, ative e feche/abra o aplicativo. Se já está autorizado, é normal não aparecer outro pedido.

## 6. Autorize o Fn e a colagem

São permissões diferentes: microfone grava; Acessibilidade permite inserir texto; Monitoração de Entrada permite observar o teclado.

1. Vá a **Ajustes do Sistema → Privacidade e Segurança → Acessibilidade** e ligue **LumeFlow**.
2. Se não estiver listado, clique em **+** e selecione **Aplicativos → LumeFlow**.
3. Volte a **Privacidade e Segurança → Monitoração de Entrada** (ou “Monitoramento de Entrada”) e autorize **LumeFlow**, se listado/solicitado.
4. Faça a autenticação com sua senha ou Touch ID no próprio Mac. Nunca envie a senha a um assistente.
5. Se aparecer **Encerrar e Reabrir**, escolha essa opção. Caso contrário, saia do LumeFlow e abra novamente.
6. Nas Preferências do LumeFlow, clique em **Verificar novamente**. Procure **Fn: conectado** e **Acessibilidade: autorizada**.
7. Clique em **Ativar Fn no LumeFlow**. Se o botão já diz **Pausar Fn**, o atalho está ativado.

## 7. Evite conflito com emojis e outros ditados

Em **Ajustes do Sistema → Teclado**, procure **Pressionar a tecla 🌐/Fn para** e escolha **Não Fazer Nada**. Pause o atalho do Wispr Flow ou de outro aplicativo que use Fn enquanto testar o LumeFlow.

Em **Ajustes do Sistema → Som → Entrada**, selecione o microfone desejado. Fale e veja se o medidor reage. Para microfone USB, confira conexão e botão de mute.

## 8. Faça o primeiro teste

1. Abra o **TextEdit** e crie um documento vazio. Clique onde o texto deve entrar.
2. Segure **Fn**, aguarde aparecer a barrinha e diga: **“Este é um teste do LumeFlow. Quero escrever com clareza.”**
3. Solte Fn e mantenha o campo selecionado enquanto transcreve.
4. Confira se o texto apareceu. A primeira transcrição pode demorar mais porque o modelo precisa carregar.
5. No **Histórico** do LumeFlow, confira o texto, teste ouvir o áudio e o botão **Copiar**.
6. Repita o teste no campo do Codex, Claude ou terminal onde você escreve.

**Modo sem segurar:** segure Fn, toque Espaço e solte as duas teclas. A barrinha mostra **×** e **✓**. Continue falando. Clique no campo de destino antes de encerrar e pressione Fn novamente ou clique em **✓** para concluir. **×** cancela. Só Fn mostra as ondas sem esses botões.

O motor em repouso não significa erro. Ele carrega sob demanda; você também pode clicar em **Preparar motor** nas Preferências. Não há corte automático por duração do ditado; falta de áudio, recursos ou falhas ainda podem interromper a captura.

## 9. Ajustes opcionais

- **Sons:** escolha o som de início/fim nas Preferências.
- **Estilo e formatação:** escolha o estilo disponível e teste uma frase antes de usar em textos longos.
- **Vocabulário:** cadastre correções para nomes e palavras que costuma usar.
- **Importar do Wispr Flow:** aceite apenas se quiser importar seus próprios dados. Pode pular a oferta inicial e usar o menu **Importar histórico do Wispr Flow** depois. Só dados locais disponíveis podem ser importados.

## Se algo não funcionar

| Problema | O que verificar |
|---|---|
| Fn não mostra a barrinha | Atalho ativo, Acessibilidade e Monitoração de Entrada. Encerre e reabra após liberar; pause outros ditados. |
| Grava e transcreve, mas não cola | Acessibilidade autorizada e cursor no campo antes de finalizar. Teste no TextEdit. Use **Histórico → Copiar** para não perder o texto. |
| Não capta voz | Microfone autorizado; entrada correta em Som; microfone conectado e sem mute. |
| Fn abre emojis | Configure Fn/🌐 como **Não Fazer Nada** em Teclado. |
| Primeiro ditado demora | Aguarde o carregamento do modelo; acompanhe o estado do motor nas Preferências. |
| Falhou a transcrição | Consulte o Histórico. Use **Recuperar** quando disponível e houver áudio salvo. |
| Parou após atualizar, apesar das chaves ligadas | Encerre o app. Em Acessibilidade, remova somente LumeFlow com **−** e adicione a cópia de Aplicativos com **+**. Reautorize, confira Microfone e Monitoração de Entrada e reabra. Não apague o histórico. |
| “Abrir ajustes” não faz nada | Abra manualmente Ajustes do Sistema e siga as seções 5 e 6. |

Se continuar falhando, [abra um relato](https://github.com/torriani/lume-flow/issues/new) com versão do LumeFlow, chip, macOS, microfone, aplicativo de destino e mensagem de erro. Não publique senhas, gravações ou textos pessoais.

## Atualizar depois

O menu **Buscar atualizações** consulta o GitHub e oferece download. **A instalação ainda é manual:** encerre o aplicativo, baixe, extraia, substitua em Aplicativos e reabra. Atualizações com assinatura de desenvolvimento podem exigir permissões novamente. Seus dados ficam separados em `~/Library/Application Support/Lume Flow`; não apague essa pasta.

## Prefere ajuda de uma IA?

[Copie este prompt de instalação e configuração](PROMPT-INSTALACAO.md). O assistente pode orientar, mas as autorizações do macOS precisam ser feitas por você.

## O que foi verificado

O pacote 0.3.3 é a cópia da instalação usada no Mac de desenvolvimento, com funcionamento confirmado pelo usuário. O ZIP teve integridade conferida e inclui motor/modelos arm64, sem histórico pessoal. Não equivale a validação em todos os Macs: instalação limpa em segundo Mac e Intel continuam pendentes. O botão ✓ deste pacote ainda é branco; o ajuste azul está no código do repositório.
