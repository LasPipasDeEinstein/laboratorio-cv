class MiComponente extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <p>Sección desarrollada utilizando componentes personalizados en JavaScript.</p>
        `;
    }
}

customElements.define('mi-saludo', MiComponente);