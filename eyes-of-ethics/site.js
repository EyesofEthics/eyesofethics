'use strict';

(() => {
    const config = window.eyesOfEthics ?? {};

    function publicHttpsUrl(value) {
        if (typeof value !== 'string' || !value.trim()) return null;
        try {
            const url = new URL(value);
            return url.protocol === 'https:' && !url.username && !url.password ? url : null;
        } catch {
            return null;
        }
    }

    // Buttons and keyboard controls always accompany touch gestures.
    function enableSwipe(surface, onStep) {
        let start = null;
        let suppressClick = false;
        surface.addEventListener('pointerdown', (event) => {
            suppressClick = false;
            start = event.isPrimary && event.pointerType === 'touch'
                ? { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
                : null;
        });
        surface.addEventListener('pointerup', (event) => {
            if (!start || event.pointerId !== start.pointerId) return;
            const horizontal = event.clientX - start.x;
            const vertical = event.clientY - start.y;
            start = null;
            if (Math.abs(horizontal) < 45 || Math.abs(horizontal) < Math.abs(vertical) * 1.3) return;
            suppressClick = true;
            onStep(horizontal < 0 ? 1 : -1);
        });
        surface.addEventListener('pointercancel', () => { start = null; });
        surface.addEventListener('click', (event) => {
            if (!suppressClick || event.detail === 0) return;
            event.preventDefault();
            event.stopPropagation();
            suppressClick = false;
        }, true);
    }

    function initializePortfolio() {
        const gallery = document.querySelector('.gallery');
        const filters = document.querySelector('.filters');
        const viewer = document.querySelector('#lightbox');
        if (!gallery || !filters || !viewer) return;

        const shoots = Array.from(gallery.querySelectorAll('.shoot'));
        const states = new Map();
        const galleryStatus = document.querySelector('#gallery-status');
        const largePhoto = viewer.querySelector('#large-photo');
        const viewerButtons = Array.from(viewer.querySelectorAll('[data-step]'));
        const supportsViewer = typeof viewer.showModal === 'function';
        let activeShoot = null;

        function renderShoot(shoot, index, announce = true) {
            const state = states.get(shoot);
            const hadPhotoFocus = state.links.includes(document.activeElement);
            state.index = (index + state.links.length) % state.links.length;

            // Move focus before hiding the previous slide from assistive technology.
            const currentLink = state.links[state.index];
            currentLink.hidden = false;
            currentLink.removeAttribute('inert');
            currentLink.removeAttribute('aria-hidden');
            currentLink.tabIndex = 0;
            if (hadPhotoFocus && !viewer.open) currentLink.focus({ preventScroll: true });

            state.links.forEach((link, photoIndex) => {
                const position = (photoIndex - state.index + state.links.length) % state.links.length;
                const isCurrent = position === 0;
                link.dataset.position = String(position);
                link.tabIndex = isCurrent ? 0 : -1;
                link.toggleAttribute('inert', !isCurrent);
                if (isCurrent) link.removeAttribute('aria-hidden');
                else link.setAttribute('aria-hidden', 'true');
                link.hidden = position > 2;
            });

            if (announce) {
                shoot.querySelector('.shoot-position').textContent = `Photo ${state.index + 1} of ${state.links.length}`;
            }
        }

        function showPhoto(index) {
            const state = states.get(activeShoot);
            if (!state) return;
            renderShoot(activeShoot, index);
            const link = state.links[state.index];
            const image = link.querySelector('img');
            largePhoto.alt = image.alt;
            largePhoto.src = link.href;
            viewer.querySelector('#photo-title').textContent = activeShoot.querySelector('h3').textContent;
            viewer.querySelector('#photo-count').textContent = `Photo ${state.index + 1} of ${state.links.length}`;
            viewer.querySelector('#photo-description').textContent = image.alt;
            for (const button of viewerButtons) button.disabled = state.links.length < 2;
        }

        for (const [shootIndex, shoot] of shoots.entries()) {
            const links = Array.from(shoot.querySelectorAll('.shoot-photo'));
            if (!links.length) continue;
            const stack = shoot.querySelector('.photo-stack');
            const controls = shoot.querySelector('.shoot-controls');
            stack.id = `shoot-stack-${shootIndex + 1}`;
            states.set(shoot, { links, index: 0 });
            shoot.classList.add('is-enhanced');
            shoot.setAttribute('role', 'group');
            if (links.length > 1) shoot.setAttribute('aria-roledescription', 'carousel');

            for (const link of links) {
                if (supportsViewer) link.setAttribute('aria-haspopup', 'dialog');
            }
            controls.hidden = links.length < 2;
            renderShoot(shoot, 0, false);

            for (const button of controls.querySelectorAll('[data-shoot-step]')) {
                button.setAttribute('aria-controls', stack.id);
                button.addEventListener('click', () => {
                    renderShoot(shoot, states.get(shoot).index + Number(button.dataset.shootStep));
                });
            }
            shoot.addEventListener('keydown', (event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                renderShoot(shoot, states.get(shoot).index + (event.key === 'ArrowLeft' ? -1 : 1));
            });
            enableSwipe(stack, (step) => renderShoot(shoot, states.get(shoot).index + step));
        }

        filters.hidden = false;
        filters.addEventListener('click', (event) => {
            const button = event.target.closest('button[data-filter]');
            if (!button) return;
            for (const option of filters.querySelectorAll('button')) {
                option.setAttribute('aria-pressed', String(option === button));
            }
            let count = 0;
            for (const shoot of shoots) {
                shoot.hidden = button.dataset.filter !== 'All' && shoot.dataset.category !== button.dataset.filter;
                if (!shoot.hidden) count++;
            }
            galleryStatus.textContent = `${count} ${count === 1 ? 'shoot' : 'shoots'} displayed.`;
        });

        if (!supportsViewer) return;
        gallery.addEventListener('click', (event) => {
            const link = event.target.closest('.shoot-photo');
            if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            activeShoot = link.closest('.shoot');
            showPhoto(states.get(activeShoot).links.indexOf(link));
            viewer.showModal();
            document.body.classList.add('viewer-open');
        });
        viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
        viewer.addEventListener('close', () => {
            document.body.classList.remove('viewer-open');
            const state = states.get(activeShoot);
            state?.links[state.index].focus({ preventScroll: true });
        });
        for (const button of viewerButtons) {
            button.addEventListener('click', () => showPhoto(states.get(activeShoot).index + Number(button.dataset.step)));
        }
        viewer.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            showPhoto(states.get(activeShoot).index + (event.key === 'ArrowLeft' ? -1 : 1));
        });
        enableSwipe(largePhoto, (step) => showPhoto(states.get(activeShoot).index + step));
    }

    function initializeCheckout() {
        const container = document.querySelector('#checkout-links');
        if (!container || !Array.isArray(config.quickOrders)) return;
        const squareHosts = new Set(['square.link', 'checkout.square.site']);

        for (const offer of config.quickOrders) {
            if (!offer || typeof offer.label !== 'string' || !offer.label.trim()) continue;
            const url = publicHttpsUrl(offer.url);
            if (!url || !squareHosts.has(url.hostname)) continue;

            const card = document.createElement('article');
            const title = document.createElement('h4');
            title.textContent = offer.label;
            card.append(title);
            if (typeof offer.description === 'string' && offer.description.trim()) {
                const description = document.createElement('p');
                description.textContent = offer.description;
                card.append(description);
            }
            const link = document.createElement('a');
            link.className = 'button';
            link.href = url.href;
            link.textContent = `Pay with Square for ${offer.label}`;
            card.append(link);
            container.append(card);
        }
        if (container.childElementCount) {
            container.hidden = false;
            document.querySelector('#checkout-unavailable').hidden = true;
        }
    }

    function initializeInquiry() {
        const form = document.querySelector('#inquiry');
        if (!form) return;
        const send = form.querySelector('#send-inquiry');
        const note = form.querySelector('#form-note');
        const summary = form.querySelector('#inquiry-errors');
        const summaryList = summary.querySelector('ul');
        const endpoint = publicHttpsUrl(config.inquiryEndpoint);
        const fields = Array.from(form.querySelectorAll('input, select, textarea'));
        const messages = new Map();
        let isSending = false;

        for (const field of fields) {
            const message = document.createElement('span');
            message.id = `${field.id}-error`;
            message.className = 'field-error';
            message.hidden = true;
            field.closest('label').append(message);
            field.setAttribute('aria-describedby', message.id);
            messages.set(field, message);
        }

        function clearErrors() {
            summary.hidden = true;
            summaryList.replaceChildren();
            for (const field of fields) {
                field.removeAttribute('aria-invalid');
                field.setCustomValidity('');
                const message = messages.get(field);
                message.textContent = '';
                message.hidden = true;
            }
        }

        function addError(field, message) {
            const item = document.createElement('li');
            if (field) {
                const inline = messages.get(field);
                field.setAttribute('aria-invalid', 'true');
                inline.textContent = message;
                inline.hidden = false;
                const link = document.createElement('a');
                link.href = `#${field.id}`;
                link.textContent = message;
                link.addEventListener('click', (event) => {
                    event.preventDefault();
                    field.focus();
                });
                item.append(link);
            } else {
                item.textContent = message;
            }
            summaryList.append(item);
        }

        function showErrors() {
            summary.hidden = false;
            summary.focus();
        }

        for (const link of document.querySelectorAll('[data-project]')) {
            link.addEventListener('click', () => {
                form.elements.project.value = link.dataset.project;
            });
        }
        if (!endpoint) return;

        form.action = endpoint.href;
        form.noValidate = true;
        send.disabled = false;
        send.removeAttribute('aria-describedby');
        form.querySelector('#inquiry-unavailable').hidden = true;

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (isSending) return;
            clearErrors();
            note.textContent = '';

            for (const field of fields) {
                if (field.required && !field.value.trim()) field.setCustomValidity('Complete this required field.');
                if (!field.checkValidity()) {
                    const label = document.querySelector(`#${field.id}-label`).textContent.replace(/ \((required|optional)\)/, '');
                    const message = field.validity.typeMismatch
                        ? `${label}: enter a valid email address.`
                        : `${label}: ${field.validationMessage}`;
                    addError(field, message);
                }
            }
            if (summaryList.childElementCount) {
                showErrors();
                return;
            }

            isSending = true;
            send.setAttribute('aria-disabled', 'true');
            send.setAttribute('aria-busy', 'true');
            note.textContent = 'Sending your inquiry…';
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 30000);

            try {
                const response = await fetch(endpoint.href, {
                    method: 'POST',
                    headers: { Accept: 'application/json' },
                    body: new FormData(form),
                    signal: controller.signal,
                });
                const result = await response.json();
                if (!response.ok || result.ok !== true) {
                    if (Array.isArray(result.errors)) {
                        for (const error of result.errors) {
                            const field = fields.find((candidate) => candidate.name === error.field);
                            if (typeof error.message === 'string') addError(field, error.message);
                        }
                    }
                    throw new Error('Inquiry delivery was not confirmed.');
                }
                form.reset();
                note.textContent = 'Your inquiry was sent. Thank you for sharing your project.';
            } catch {
                if (!summaryList.childElementCount) {
                    addError(null, 'We couldn’t confirm delivery. Your details are still here. Please try again.');
                }
                note.textContent = '';
                showErrors();
            } finally {
                clearTimeout(timeout);
                isSending = false;
                send.removeAttribute('aria-disabled');
                send.removeAttribute('aria-busy');
            }
        });
    }

    initializePortfolio();
    initializeCheckout();
    initializeInquiry();
})();
