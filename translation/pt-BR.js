/**
 * Tradução para Português Brasileiro (pt-BR)
 * Password Strength Validator Translation
 * 
 * Este arquivo contém todas as traduções para o validador de força de senha
 */
(function() {
  'use strict';

  // Objeto global de traduções
  window.PasswordStrengthTranslations = window.PasswordStrengthTranslations || {};
  
  // Traduções para português brasileiro
  window.PasswordStrengthTranslations['pt-BR'] = {
    
    // Mensagens de força da senha
    strength: {
      'way_too_weak': 'Muito Fraca',
      'very_weak': 'Muito Fraca',
      'weak': 'Fraca',
      'medium': 'Média',
      'strong': 'Forte',
      'very_strong': 'Muito Forte'
    },
    
    // Requisitos de validação
    requirements: {
      'special_characters': ' Caracteres Especiais',
      'uppercase': ' Maiúsculas',
      'numbers': ' Números', 
      'lowercase': ' Minúsculas'
    },
    
    // Mensagens de feedback
    feedback: {
      'you_need': ' Você precisa de',
      'more_characters': 'mais {count} caracteres',
      'characters_required': 'caracteres obrigatórios',
      'missing_requirements': 'Requisitos em falta:'
    },
    
    // Mensagens de erro
    errors: {
      'element_not_found': 'Elemento de senha não encontrado:',
      'invalid_character': 'Caractere não permitido',
      'max_length_exceeded': 'Comprimento máximo excedido'
    },
    
    // Mensagens de ajuda
    help: {
      'password_rules': 'Regras para senha:',
      'min_length': 'Mínimo de {count} caracteres',
      'max_length': 'Máximo de {count} caracteres',
      'must_contain': 'Deve conter:',
      'special_chars': '• Pelo menos 1 caractere especial (!@#$%&*_?)',
      'uppercase_chars': '• Pelo menos 1 letra maiúscula (A-Z)',
      'lowercase_chars': '• Pelo menos 1 letra minúscula (a-z)',
      'numbers': '• Pelo menos 1 número (0-9)'
    }
  };

  /**
   * Função auxiliar para obter texto traduzido
   * @param {string} key - Chave da tradução (ex: 'strength.weak')
   * @param {Object} params - Parâmetros para substituição (ex: {count: 3})
   * @param {string} locale - Idioma (padrão: 'pt-BR')
   * @returns {string} Texto traduzido
   */
  window.getPasswordTranslation = function(key, params, locale) {
    locale = locale || 'pt-BR';
    params = params || {};
    
    const translations = window.PasswordStrengthTranslations[locale];
    if (!translations) {
      console.warn('Tradução não encontrada para idioma:', locale);
      return key;
    }
    
    // Navega através das chaves aninhadas (ex: 'strength.weak')
    const keys = key.split('.');
    let translation = translations;
    
    for (let i = 0; i < keys.length; i++) {
      translation = translation[keys[i]];
      if (!translation) {
        console.warn('Chave de tradução não encontrada:', key);
        return key;
      }
    }
    
    // Substitui parâmetros no texto
    let result = translation;
    Object.keys(params).forEach(function(param) {
      result = result.replace('{' + param + '}', params[param]);
    });
    
    return result;
  };

  /**
   * Função para definir o idioma padrão
   * @param {string} locale - Código do idioma (ex: 'pt-BR', 'en-US')
   */
  window.setPasswordStrengthLocale = function(locale) {
    window.PasswordStrengthTranslations.defaultLocale = locale;
  };

  /**
   * Função para adicionar ou sobrescrever traduções
   * @param {string} locale - Código do idioma
   * @param {Object} translations - Objeto com as traduções
   */
  window.addPasswordTranslations = function(locale, translations) {
    window.PasswordStrengthTranslations[locale] = window.PasswordStrengthTranslations[locale] || {};
    
    // Merge profundo das traduções
    function deepMerge(target, source) {
      for (let key in source) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          target[key] = target[key] || {};
          deepMerge(target[key], source[key]);
        } else {
          target[key] = source[key];
        }
      }
    }
    
    deepMerge(window.PasswordStrengthTranslations[locale], translations);
  };

  // Define pt-BR como idioma padrão
  window.setPasswordStrengthLocale('pt-BR');

})();

/**
 * Exemplos de uso:
 * 
 * // Obter tradução simples
 * const weakText = getPasswordTranslation('strength.weak'); // "Fraca"
 * 
 * // Obter tradução com parâmetros
 * const needMore = getPasswordTranslation('feedback.more_characters', {count: 3}); 
 * // "mais 3 caracteres"
 * 
 * // Obter tradução em idioma específico
 * const strongText = getPasswordTranslation('strength.strong', {}, 'en-US');
 * 
 * // Adicionar traduções customizadas
 * addPasswordTranslations('pt-BR', {
 *   custom: {
 *     'my_message': 'Minha mensagem personalizada'
 *   }
 * });
 */