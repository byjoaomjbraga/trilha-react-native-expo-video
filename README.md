# Captura de Vídeo

![Banner do projeto](.github/expo-video-banner.png)

Aplicativo Expo para gravar um vídeo com a câmera do dispositivo, visualizar a gravação, salvá-la na biblioteca de mídia ou compartilhá-la.

## Origem do projeto

Este projeto foi desenvolvido a partir do desafio prático **Captura de Vídeo**, da [Formação React Native Developer da DIO](https://web.dio.me/track/formacao-react-native-developer). A proposta do desafio é aplicar os conceitos estudados para criar um aplicativo de captura de vídeo e publicar uma implementação própria, que pode reproduzir ou evoluir a referência apresentada no curso.

O ponto de partida conceitual e o código de referência da atividade estão no [repositório da Digital Innovation One](https://github.com/digitalinnovationone/trilha-react-native-expo-video). Esta versão é uma implementação atualizada e independente: preserva a ideia central do exercício gravar, visualizar, salvar e compartilhar vídeos e adapta dependências, APIs e configuração às versões atuais do Expo usadas aqui.

## Funcionalidades

- Solicita acesso à câmera e ao microfone antes de gravar.
- Grava vídeos de até 60 segundos e permite interromper a gravação.
- Reproduz a gravação antes de decidir o que fazer.
- Salva o vídeo na biblioteca de mídia mediante permissão solicitada no momento do salvamento.
- Compartilha o arquivo de vídeo usando a folha de compartilhamento do sistema.
- Permite descartar a gravação.
- Inclui identidade visual própria para os ícones Android/iOS e splash screen.

## Tecnologias

- Expo SDK 58
- React Native 0.88
- `expo-camera` (`CameraView`)
- `expo-video`
- `expo-media-library`
- `expo-sharing`

### Dependências do desafio e escolhas desta versão

Os comandos apresentados no material do desafio são instruções de instalação para o ambiente e as versões usados naquela atividade. Eles não representam uma lista de pacotes que esta versão deixou de usar:

| Pacote indicado no desafio | Uso neste projeto |
| --- | --- |
| `expo-camera` | **Usado.** A câmera grava o vídeo e solicita as permissões de câmera e microfone. |
| `expo-av` | **Substituído por `expo-video`.** O `expo-av` foi descontinuado pelo Expo; esta versão usa `expo-video` para reproduzir a gravação. |
| `expo-media-library` | **Usado.** Salva o vídeo na biblioteca de mídia do dispositivo. |
| `expo-sharing` | **Usado.** Abre o compartilhamento nativo para o arquivo gravado. |

Por isso, não é necessário executar novamente `npx expo install expo-camera expo-av expo-media-library expo-sharing`: além de o `expo-av` não ser usado, as dependências já estão declaradas no `package.json` e fixadas pelo `package-lock.json`. Para instalar exatamente as dependências deste projeto, use `npm ci`. O `npx expo install` continua sendo a forma recomendada de adicionar ou atualizar pacotes Expo compatíveis com o SDK do projeto.

## Executar

Requer uma versão do Node.js compatível com o Expo SDK 58 e npm.

```bash
npm ci
npx expo start
```

Abra o projeto em um dispositivo Android ou iOS com uma versão do Expo Go compatível com o SDK do projeto ou use um development build.

Para validar as dependências e a configuração Expo:

```bash
npx expo install --check
npx expo-doctor
```

## Atualizações em relação ao material original

O material de referência foi criado para Expo SDK 49. Esta implementação usa Expo SDK 58 e APIs documentadas para essa versão:

| Projeto original | Atualização |
| --- | --- |
| `expo-av` e o componente `Video` | `expo-video`, com `useVideoPlayer` e `VideoView`; `expo-av` foi descontinuado pelo Expo. |
| Componente e permissões estáticas da câmera | `CameraView`, `useCameraPermissions` e `useMicrophonePermissions`. |
| Configuração de gravação por `quality` nas opções de `recordAsync` | Qualidade definida pela propriedade `videoQuality` de `CameraView`; `recordAsync` recebe as opções de duração. |
| Salvamento usando a API legada de mídia | API atual `Asset.create`, com permissão de escrita para vídeo pedida somente ao salvar. |
| Propriedade antiga `splash` no `app.json` | Configuração do splash screen pelo plugin `expo-splash-screen`. |
| Babel preset repetido em `babel.config.js` | Usa a configuração padrão do Expo; o arquivo Babel customizado não é necessário. |
| Dependências do Expo SDK 49 | Dependências alinhadas ao Expo SDK 58 e React Native 0.88. |

O código e os comandos da aula continuam úteis como referência do desafio, mas imports e instruções de instalação devem ser adaptados ao SDK utilizado. As referências oficiais abaixo documentam as APIs desta implementação.

## Referências

- [Desafio original da DIO: Captura de Vídeo](https://web.dio.me/lab/captura-de-video/learning/701e46af-5a3a-4d82-b305-1b641bf9af36)
- [Repositório original da trilha](https://github.com/digitalinnovationone/trilha-react-native-expo-video)
- [Expo Camera SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/camera/)
- [Expo Video SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/video/)
- [Expo MediaLibrary SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/media-library/)
- [Expo Sharing SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/sharing/)
- [Guia oficial de atualização do Expo SDK](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/)
