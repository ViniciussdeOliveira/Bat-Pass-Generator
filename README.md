# Bat-Senha

Um aplicativo mobile desenvolvido em **React Native** com **Expo**, que gera senhas seguras de forma prática e rápida, com uma interface personalizada inspirada no Batman.


## Screenshots

<img src="./assets/telaPrincipal.png" alt="Tela" width="200"/>


## Funcionalidades

  * **Geração Instantânea:** Crie senhas fortes com um único toque.
  * **Copiar para Área de Transferência:** Copie a senha gerada facilmente para usar onde precisar.
  * **Interface Temática:** Uma experiência imersiva com um design inspirado no universo do Batman.
  * **Componentes Reutilizáveis:**
      * `BatButton`: Botão estilizado para ações principais.
      * `BatTextInput`: Campo de entrada customizado para exibir a senha.
      * `BatLogo`: Logotipo do aplicativo.
  * **Layout Responsivo:** Interface adaptável e estilizada com **TypeScript** e Flexbox.


## Tecnologias Utilizadas

### Principais

  * [React](https://react.dev/): Biblioteca para construir a interface do usuário.
  * [React Native](https://reactnative.dev/): Framework para desenvolvimento de aplicativos nativos para Android e iOS.
  * [Expo](https://expo.dev/): Plataforma e conjunto de ferramentas para facilitar o desenvolvimento universal com React.
  * [TypeScript](https://www.typescriptlang.org/): Superset do JavaScript que adiciona tipagem estática ao código.
  * [Expo Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/): Para funcionalidade de copiar e colar.
  * [React Native Web](https://necolas.github.io/react-native-web/): Para compatibilidade e execução do app em navegadores web.

### Ambiente de Desenvolvimento

  * [@babel/core](https://babeljs.io/): Compilador JavaScript para garantir compatibilidade.
  * [Node.js](https://nodejs.org/): Ambiente de execução do JavaScript no servidor.


## Como Rodar o Projeto

### Pré-requisitos

  * [Node.js](https://nodejs.org/) (versão LTS recomendada) instalado.
  * [Expo Go](https://expo.dev/client) instalado no seu celular (Android/iOS) para testes mobile.
  * Git para clonar o repositório.

### Passos

1.  **Clone este repositório:**

    ```bash
    git clone https://github.com/ViniciussdeOliveira/Bat-Pass-Generator.git
    ```

2.  **Navegue até o diretório do projeto:**

    ```bash
    cd Bat-Pass-Generator
    ```

3.  **Instale as dependências:**

    ```bash
    npm install
    ```

4.  **Inicie o projeto:**

      * **Para desenvolvimento (recomendado):**
        Inicia o servidor de desenvolvimento Metro. Você pode escanear o QR Code com o app **Expo Go** no seu celular.

        ```bash
        npx expo start
        ```

      * **Para rodar diretamente no Android:**
        (Requer o ambiente Android configurado)

        ```bash
        npm run android
        ```

      * **Para rodar diretamente no iOS:**
        (Requer um macOS e ambiente iOS configurado)

        ```bash
        npm run ios
        ```

      * **Para rodar no navegador web:**

        ```bash
        npm run web
        ```
