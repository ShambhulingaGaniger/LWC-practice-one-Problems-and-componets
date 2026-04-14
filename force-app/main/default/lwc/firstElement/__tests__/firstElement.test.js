import { createElement } from '@lwc/engine-dom';
import FirstElement from 'c/firstElement';

describe('c-first-element', () => {
    afterEach(() => {
        // Reset shared DOM between tests
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
        jest.clearAllMocks();
    });

    it('renders default greeting', () => {
        const element = createElement('c-first-element', {
            is: FirstElement
        });
        document.body.appendChild(element);

        const p = element.shadowRoot.querySelector('p.slds-text-heading_medium');
        expect(p).not.toBeNull();
        expect(p.textContent).toBe('Hello!');
    });

    it('updates greeting when name changes', async () => {
        const element = createElement('c-first-element', {
            is: FirstElement
        });
        document.body.appendChild(element);

        const input = element.shadowRoot.querySelector('lightning-input');
        // simulate change event
        input.value = 'Ankith';
        input.dispatchEvent(new CustomEvent('change', { detail: { value: 'Ankith' } }));

        // Wait for re-render
        await Promise.resolve();

        const p = element.shadowRoot.querySelector('p.slds-text-heading_medium');
        expect(p.textContent).toBe('Hello, Ankith!');
    });

    it('shows API message when message public property is set', () => {
        const element = createElement('c-first-element', {
            is: FirstElement
        });
        element.message = 'Public API works';
        document.body.appendChild(element);

        const apiMsg = element.shadowRoot.querySelector('template + .slds-text-body_regular, p.slds-text-body_regular');
        // Select the paragraph that contains the API message text
        const allParas = element.shadowRoot.querySelectorAll('p.slds-text-body_regular');
        const match = Array.from(allParas).find(p => p.textContent.includes('From API property:'));
        expect(match).toBeTruthy();
        expect(match.textContent).toContain('Public API works');
    });
});
