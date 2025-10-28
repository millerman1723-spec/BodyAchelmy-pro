class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: rgba(15, 23, 42, 0.9);
                    backdrop-filter: blur(10px);
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    color: #9ca3af;
                    padding: 2rem;
                    text-align: center;
                    margin-top: auto;
                }
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                }
                .footer-links {
                    display: flex;
                    justify-content: center;
                    gap: 2rem;
                    margin-bottom: 1rem;
                    flex-wrap: wrap;
                }
                .footer-links a {
                    color: #9ca3af;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                .footer-links a:hover {
                    color: white;
                }
                .copyright {
                    font-size: 0.875rem;
                }
            </style>
            <footer>
                <div class="footer-content">
                    <div class="footer-links">
                        <a href="/privacy.html">Privacy Policy</a>
                        <a href="/terms.html">Terms of Service</a>
                        <a href="/contact.html">Contact</a>
                        <a href="/api.html">API</a>
                    </div>
                    <p class="copyright">&copy; 2024 BodyAlchemy Pro. Advanced digital enhancement tools. Use responsibly.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);