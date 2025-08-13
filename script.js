/**
 * Password Strength Validator
 * Função para validar força de senha em um elemento específico
 */
(function() {
  'use strict';

  /**
   * Inicializa o validador de força de senha para um elemento específico
   * @param {string} passwordElementId - ID do elemento input de senha
   * @param {Object} options - Opções de configuração
   * @param {string} options.feedbackElementId - ID do elemento para mostrar feedback (opcional)
   * @param {string} options.progressBarElementId - ID da barra de progresso (opcional)
   * @param {string} options.confirmPasswordElementId - ID do campo de confirmação de senha (opcional)
   * @param {number} options.minLength - Comprimento mínimo da senha (padrão: 8)
   * @param {number} options.maxLength - Comprimento máximo da senha (padrão: 20)
   */
  window.initPasswordStrengthValidator = function(passwordElementId, options) {
    options = options || {};
    const locale = options.locale || 'pt-BR';
    
    // Função auxiliar para obter traduções (declarada cedo para uso imediato)
    function t(key, params) {
      if (typeof window.getPasswordTranslation === 'function') {
        return window.getPasswordTranslation(key, params, locale);
      }
      // Fallback caso a tradução não esteja carregada
      const fallbacks = {
        'requirements.special_characters': ' Caracteres Especiais',
        'requirements.uppercase': ' Maiúsculas', 
        'requirements.numbers': ' Números',
        'requirements.lowercase': ' Minúsculas',
        'strength.way_too_weak': 'Muito Fraca',
        'strength.very_weak': 'Muito Fraca',
        'strength.weak': 'Fraca',
        'strength.medium': 'Média',
        'strength.strong': 'Forte',
        'errors.element_not_found': 'Elemento de senha não encontrado:',
        'feedback.you_need': ' Você precisa de',
        'feedback.more_characters': 'mais {count} caracteres'
      };
      let result = fallbacks[key] || key;
      if (params) {
        Object.keys(params).forEach(function(param) {
          result = result.replace('{' + param + '}', params[param]);
        });
      }
      return result;
    }
    
    const passwordElement = document.getElementById(passwordElementId);
    if (!passwordElement) {
      console.error(t('errors.element_not_found'), passwordElementId);
      return;
    }

    const feedbackElement = options.feedbackElementId ? document.getElementById(options.feedbackElementId) : null;
    const progressBarElement = options.progressBarElementId ? document.getElementById(options.progressBarElementId) : null;
    const confirmPasswordElement = options.confirmPasswordElementId ? document.getElementById(options.confirmPasswordElementId) : null;
    
    const minLength = options.minLength || 8;
    const maxLength = options.maxLength || 20;

    // Padrões de validação com traduções
    const validationPatterns = [
      { regex: /[$@$!%*#?&]/, message: t('requirements.special_characters') },
      { regex: /[A-Z]/, message: t('requirements.uppercase') },
      { regex: /[0-9]/, message: t('requirements.numbers') },
      { regex: /[a-z]/, message: t('requirements.lowercase') }
    ];

    // Caracteres permitidos
    const allowedChars = /[!@#$%&*_?A-Za-z0-9]/;

    /**
     * Valida a força da senha
     * @param {string} password - Senha a ser validada
     * @returns {Object} Objeto com informações de validação
     */
    function validatePasswordStrength(password) {
      const missingRequirements = [];
      let matchedRequirements = 0;

      // Verifica cada padrão
      validationPatterns.forEach(function(pattern) {
        if (pattern.regex.test(password)) {
          matchedRequirements++;
        } else {
          missingRequirements.push(pattern.message);
        }
      });

      // Determina a força da senha
      let strength = "";
      let progressPercentage = 0;
      let cssClass = "";

      switch (matchedRequirements) {
        case 0:
        case 1:
          strength = t('strength.way_too_weak');
          progressPercentage = 15;
          cssClass = "bg-danger";
          break;
        case 2:
          strength = t('strength.very_weak');
          progressPercentage = 25;
          cssClass = "bg-danger";
          break;
        case 3:
          strength = t('strength.weak');
          progressPercentage = 34;
          cssClass = "bg-warning";
          break;
        case 4:
          strength = t('strength.medium');
          progressPercentage = 65;
          cssClass = "bg-warning";
          break;
      }

      // Se atende todos os requisitos E tem pelo menos minLength caracteres
      if (matchedRequirements === 4 && password.length >= minLength) {
        strength = t('strength.strong');
        cssClass = "bg-success";
        progressPercentage = 85;
      }

      // Adiciona pontuação baseada no comprimento
      if (password.length > 0) {
        progressPercentage += (password.length * 1.75);
      }

      // Limita a 100%
      progressPercentage = Math.min(progressPercentage, 100);

      return {
        strength: strength,
        progressPercentage: progressPercentage,
        cssClass: cssClass,
        missingRequirements: missingRequirements,
        isValid: matchedRequirements === 4 && password.length >= minLength,
        lengthValid: password.length >= minLength
      };
    }

    /**
     * Atualiza o feedback visual
     * @param {Object} validation - Resultado da validação
     */
    function updateFeedback(validation) {
      let feedbackText = validation.strength;

      // Adiciona requisitos faltantes
      if (!validation.lengthValid) {
        const needed = minLength - passwordElement.value.length;
        const moreChars = t('feedback.more_characters', {count: needed});
        feedbackText += ` ${t('feedback.you_need')} ${moreChars},`;
      }

      if (validation.missingRequirements.length > 0) {
        feedbackText += t('feedback.you_need') + validation.missingRequirements.join(",");
      }

      // Atualiza elemento de feedback
      if (feedbackElement) {
        feedbackElement.textContent = feedbackText;
      }

      // Atualiza barra de progresso
      if (progressBarElement) {
        progressBarElement.classList.remove('bg-danger', 'bg-warning', 'bg-success');
        progressBarElement.classList.add(validation.cssClass);
        progressBarElement.style.width = validation.progressPercentage + "%";
      }

      // Define validade customizada
      if (validation.isValid) {
        passwordElement.setCustomValidity("");
      } else {
        passwordElement.setCustomValidity(validation.strength);
      }

      // Adiciona classe de validação ao container pai
      if (passwordElement.parentNode) {
        passwordElement.parentNode.classList.add('was-validated');
      }

      // Habilita/desabilita campo de confirmação
      if (confirmPasswordElement) {
        confirmPasswordElement.disabled = !validation.isValid;
      }
    }

    // Event listener para keypress (filtra caracteres inválidos)
    passwordElement.addEventListener('keypress', function(event) {
      const chr = String.fromCharCode(event.which);
      
      // Permite caracteres válidos ou se já atingiu o comprimento máximo
      if (!allowedChars.test(chr) && passwordElement.value.length < maxLength) {
        event.preventDefault();
        event.stopPropagation();
      }

      // Impede entrada se atingiu comprimento máximo
      if (passwordElement.value.length >= maxLength) {
        event.preventDefault();
        event.stopPropagation();
      }
    });

    // Event listener para keyup (valida em tempo real)
    passwordElement.addEventListener('keyup', function() {
      const validation = validatePasswordStrength(passwordElement.value);
      updateFeedback(validation);
    });

    // Event listener para blur (validação final)
    passwordElement.addEventListener('blur', function() {
      const validation = validatePasswordStrength(passwordElement.value);
      updateFeedback(validation);
    });

    // Retorna objeto com métodos públicos
    return {
      validate: function() {
        return validatePasswordStrength(passwordElement.value);
      },
      getElement: function() {
        return passwordElement;
      },
      updateFeedback: updateFeedback
    };
  };

})();
