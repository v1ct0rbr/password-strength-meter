/**
 * Exemplos de uso da função initPasswordStrengthValidator
 * 
 * A nova função é muito mais flexível e não depende de classes específicas.
 * Basta passar o ID do elemento de senha e as opções desejadas.
 */

// Exemplo 1: Uso básico - apenas validação do campo de senha
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa o validador para o campo password1
    const passwordValidator = initPasswordStrengthValidator('password1');
});

// Exemplo 2: Uso completo com todos os elementos opcionais
document.addEventListener('DOMContentLoaded', function() {
    const passwordValidator = initPasswordStrengthValidator('password1', {
        feedbackElementId: 'password-feedback',        // Elemento para mostrar mensagens
        progressBarElementId: 'progressbar',           // Barra de progresso
        confirmPasswordElementId: 'password2',         // Campo de confirmação
        minLength: 8,                                  // Comprimento mínimo
        maxLength: 20                                  // Comprimento máximo
    });
    
    // Você pode usar métodos do validador
    console.log('Validação atual:', passwordValidator.validate());
});

// Exemplo 3: Para o seu caso específico (alteracao-senha/passo2.html)
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa validador para password1 com barra de progresso
    const validator1 = initPasswordStrengthValidator('password1', {
        progressBarElementId: 'progressbar',
        confirmPasswordElementId: 'password2',
        minLength: 8,
        maxLength: 20
    });
    
    // Se você quiser validar programaticamente
    document.getElementById('submit_button').addEventListener('click', function(e) {
        const validation = validator1.validate();
        if (!validation.isValid) {
            e.preventDefault();
            alert('Senha não atende aos requisitos mínimos');
        }
    });
});

// Exemplo 4: Múltiplos campos de senha na mesma página
document.addEventListener('DOMContentLoaded', function() {
    // Validador para senha principal
    const mainPasswordValidator = initPasswordStrengthValidator('mainPassword', {
        feedbackElementId: 'main-feedback',
        progressBarElementId: 'main-progressbar'
    });
    
    // Validador para senha administrativa
    const adminPasswordValidator = initPasswordStrengthValidator('adminPassword', {
        feedbackElementId: 'admin-feedback',
        progressBarElementId: 'admin-progressbar',
        minLength: 10  // Requisito mais rigoroso para admin
    });
});
