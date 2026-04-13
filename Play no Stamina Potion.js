// ==UserScript==
// @name         Bestiary Arena - AutoStamina + Autoplay
// @namespace    http://tampermonkey.net
// @version      1.0
// @description  Usa potion, espera regenerar e dá autoplay ao retornar stamina
// @author       ModLoaderScript
// @match        https://bestiaryarena.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // --- CONFIGURAÇÕES ---
    const MIN_STAMINA = 5; // Stamina mínima para usar poção/parar
    const REGEN_STAMINA = 100; // Stamina alvo para reiniciar o autoplay
    const POTION_NAME = "Stamina Potion"; // Nome ou parte do nome da poção
    const CHECK_INTERVAL = 5000; // Verificar a cada 5 segundos

    // --- ELEMENTOS DA UI (Exemplos baseados na estrutura típica do jogo) ---
    // NOTA: Os seletores CSS (#stamina, .btn-play) podem mudar.
    // É necessário ajustar caso a interface seja atualizada.
    function getStamina() {
        return parseInt(document.querySelector('#stamina-value')?.innerText || 0);
    }

    function hasPotions() {
        // Verifica se há poção no inventário
        return document.querySelectorAll('.inventory-item-name:contains("' + POTION_NAME + '")').length > 0;
    }

    function usePotion() {
        console.log("Tentando usar poção de stamina...");
        // Simula o clique na poção
        const potionBtn = document.querySelector('.use-potion-btn');
        if (potionBtn) potionBtn.click();
    }

    function isAutoplayActive() {
        // Verifica se o autoplay já está rodando
        return document.querySelector('.autoplay-btn')?.classList.contains('active');
    }

    function startAutoplay() {
        console.log("Iniciando Autoplay...");
        const playBtn = document.querySelector('.autoplay-btn');
        if (playBtn && !isAutoplayActive()) playBtn.click();
    }

    // --- LÓGICA PRINCIPAL ---
    setInterval(() => {
        let currentStamina = getStamina();

        if (currentStamina <= MIN_STAMINA) {
            if (hasPotions()) {
                usePotion();
            } else {
                console.log("Sem poções. Aguardando regeneração natural...");
                // Aguarda a stamina subir para o valor seguro
            }
        } else if (currentStamina >= REGEN_STAMINA && !isAutoplayActive()) {
            startAutoplay();
        }

    }, CHECK_INTERVAL);

})();
