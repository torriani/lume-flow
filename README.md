# LumeFlow

Ditado local para macOS, em Electron, com Whisper embarcado. Código MIT.

📚 **[Documentação completa do produto](docs/produto/README.md)** — manual, funcionamento, dados, limitações, diagnóstico e desenvolvimento. Consulte também o **[estado de cada versão](docs/produto/VERSOES.md)** antes de procurar recursos nos instaladores.

## Baixar e começar

### [⬇ Baixar LumeFlow 0.3.3 — Mac Apple Silicon](https://github.com/torriani/lume-flow/releases/download/v0.3.3-preview.1/LumeFlow-0.3.3-mac-arm64.zip)

**[Passo a passo: instalar, configurar e testar](docs/INSTALACAO.md)** · **[Prompt para pedir ajuda a uma IA](docs/PROMPT-INSTALACAO.md)** · **[Página do download](https://github.com/torriani/lume-flow/releases/tag/v0.3.3-preview.1)**

1. Baixe o ZIP (633 MB), extraia e arraste **LumeFlow** para **Aplicativos**.
2. Abra e siga o guia para autorizar **Microfone, Acessibilidade e Monitoração de Entrada**.
3. Ative Fn, clique num campo de texto, segure Fn para falar e solte para transcrever.

**Para chips Apple M1 ou posteriores, macOS 14+.** Motor e modelos incluídos; não precisa instalar Whisper, usar Terminal ou ter chave de API. Intel, Windows e Linux não têm pacote 0.3.3 nesta release.

**Prévia experimental:** sem notarização Apple; pode exigir autorização de abertura e permissões. Validada no Mac de desenvolvimento, ainda sem confirmação de instalação limpa em um segundo Mac. [Compatibilidade e solução de problemas](docs/INSTALACAO.md).

## Conheça as telas

Capturas reais da versão local 0.2.1 em desenvolvimento, com **dados fictícios de demonstração**. A prévia 0.3.0 reúne essas melhorias; consulte o [estado das versões](docs/produto/VERSOES.md).

### Histórico: ouvir, copiar e revisar

![Histórico do LumeFlow com dados demonstrativos](docs/imagens/historico.png)

### Insights: acompanhe seu uso

![Insights do LumeFlow com métricas fictícias](docs/imagens/insights.png)

<details>
<summary>Veja também estilos, vocabulário e preferências</summary>

### Voz e estilo

![Voz e estilo](docs/imagens/estilos.png)

### Vocabulário pessoal

![Vocabulário com exemplos fictícios](docs/imagens/vocabulario.png)

### Preferências

![Preferências do LumeFlow](docs/imagens/preferencias.png)

</details>

## Projeto aberto à comunidade

Você pode modificar e distribuir sua versão sob a licença MIT, ou propor melhorias neste repositório. Faça um fork e envie um **pull request para revisão de @torriani**. As contribuições não são integradas automaticamente. Leia o [guia de contribuição em português](CONTRIBUTING.md).

## Uso

- Segure Fn para falar; solte para encerrar.
- Fn + Espaço: modo fixo. Solte as teclas e continue falando. Fn novamente ou o botão ✓ na barrinha encerra. Confirmado no Mac de desenvolvimento; valide também no seu teclado.
- Esc cancela, preservando o áudio.
- Clique no campo desejado antes de encerrar. O destino é escolhido ao finalizar; se mudar novamente durante o processamento, o texto permanece no histórico para copiar.
- Histórico: Ouvir, Copiar e Recuperar (quando houver áudio de uma gravação sem resultado).
- Preferências: sons, estilo, limpeza de texto, permissões e formato.

**A partir da 0.3.0:** o processo **Lume Server** carrega ao iniciar o ditado e encerra após dois minutos sem uso. O primeiro ditado após repouso pode demorar mais; a captura é solicitada sem aguardar o carregamento. Na 0.2.0 publicada o motor permanece carregado.

Áudio e texto são processados localmente. Não exige assinatura, conta, chave de API, Claude ou Codex. O primeiro carregamento do modelo pode levar dezenas de segundos; velocidade varia com hardware. Não é transcrição de reuniões ao vivo.

## Instalar

Siga o [guia completo de instalação e configuração](docs/INSTALACAO.md). O download recomendado é a prévia 0.3.3 para Apple Silicon. Extraia e copie LumeFlow.app para Aplicativos. A aplicação e seus modelos ocupam aproximadamente 1 GB, além do histórico pessoal.

## Compilar a partir do código

Requisitos: macOS 14+, Xcode Command Line Tools, Node.js 22.13+ (npm), CMake, Git e Python 3. Em uma pasta nova:

```sh
npm ci
npm test
npm run native
sh scripts/build-engine.sh
npm run models
npm run package
```

Resultado: `build/releases/LumeFlow-darwin-arm64/LumeFlow.app`.
Para Intel, use `export LUME_ARCH=x64` antes dos três comandos de compilação/empacotamento. O compilador normaliza x64 para x86_64. Não misture binários de arquiteturas diferentes; o empacotamento verifica ambos.

O motor é fixado a um commit, as dependências npm têm lockfile e os modelos têm SHA-256 verificado. Isso permite reproduzir a receita de build; não garante binários bit a bit idênticos entre SDKs.

`LUME_SDKROOT` e `LUME_CMAKE` são opções de compilação, não dependências da instalação do aluno. O pacote carrega seus próprios binários e modelos. O workflow em `.github/workflows/build.yml` prepara as duas arquiteturas, mas sua primeira execução foi bloqueada pelo GitHub antes de iniciar os jobs. A validação de CI permanece pendente; veja a matriz de release.

## Privacidade e distribuição

Dados pessoais ficam em `~/Library/Application Support/Lume Flow`, separados do aplicativo e por usuário macOS. Nenhum histórico, dicionário pessoal, áudio, credencial ou configuração do autor é necessário para executar. **Assistente da 0.3.0:** na primeira abertura, oferece importar o histórico local do Wispr Flow, somente após confirmação, e permite tentar depois pelo menu LumeFlow → Importar histórico do Wispr Flow. Na 0.2.0 pública, a importação usa ferramentas de desenvolvimento. Textos, estatísticas e áudios disponíveis são copiados sem alterar o original ou duplicar registros; dados existentes somente na nuvem e áudios ausentes não podem ser recuperados por essa importação.

`npm run source` gera `build/LumeFlow-source.zip` por lista permitida de arquivos. Não publique a pasta de trabalho inteira: `.local` contém material privado de desenvolvimento. Não distribua backups pessoais exportados pelo aplicativo.

## Licenças

Código do aplicativo: [MIT](LICENSE). Dependências e modelos: [NOTICE.md](NOTICE.md) e `docs/licenses`. O código não inclui o aplicativo Wispr, seus sons ou seus serviços.

## Atualizações

A prévia 0.3.0 busca versões novas no GitHub ao abrir e pelo menu **Buscar atualizações**. Oferece o download correto para seu Mac; a substituição do aplicativo ainda é manual por falta do certificado Apple Developer. [Como atualizar e publicar versões](docs/ATUALIZACOES.md). Quem usa a 0.1 ou 0.2 precisa instalar esta versão manualmente.
