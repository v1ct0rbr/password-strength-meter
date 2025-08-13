# Password Strength Meter

Este projeto é um medidor de força de senha simples e personalizável, desenvolvido em JavaScript puro, com suporte a traduções.

## Funcionalidades
- Avaliação da força da senha em tempo real
- Mensagens de feedback para o usuário
- Suporte a múltiplos idiomas (exemplo: pt-BR)
- Fácil integração em qualquer página web

## Estrutura do Projeto
- `script.js`: Script principal do medidor de força de senha
- `example-usage.js`: Exemplo de uso do medidor
- `example-pt-br.html`: Exemplo de página HTML utilizando o medidor em português
- `translation/pt-BR.js`: Tradução das mensagens para português do Brasil

## Como Usar
1. Inclua o `script.js` e o arquivo de tradução desejado em sua página HTML.
2. Adicione um campo de senha e um elemento para exibir o feedback.
3. Utilize o exemplo em `example-usage.js` como referência para integração.

```html
<script src="translation/pt-BR.js"></script>
<script src="script.js"></script>
<script src="example-usage.js"></script>
```

## Exemplo
Veja o arquivo `example-pt-br.html` para um exemplo completo de uso.

## Personalização
- Para adicionar novos idiomas, crie um novo arquivo de tradução em `translation/` seguindo o modelo de `pt-BR.js`.
- As mensagens e critérios de força podem ser ajustados conforme necessário.

## Licença
Este projeto está licenciado sob a licença MIT.

## Screenshot

![Screenshot do Password Strength Meter](screenshot.png)

