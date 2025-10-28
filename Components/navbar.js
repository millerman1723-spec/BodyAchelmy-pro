class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: rgba(15, 23, 42, 0.8);
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                }
                .logo {
                    color: white;
                    font-weight: bold;
                    font-size: 1.5rem;
                    background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                ul {
                    display: flex;
                    gap: 2rem;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }
                a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                a:hover {
                    color: white;
                    transform: translateY(-1px);
                }
                .nav-link.active {
                    color: #8b5cf6;
                }
                @media (max-width: 768px) {
                    nav {
                        padding: 1rem;
                        flex-direction: column;
                        gap: 1rem;
                    }
                    ul {
                        gap: 1rem;
                    }
                }
            </style>
            <nav>
                <div class="logo">BodyAlchemy Pro 🪄</div>
                <ul>
                    <li><a href="/" class="nav-link active"><i data-feather="home"></i> Home</a></li>
                    <li><a href="/gallery.html"><i data-feather="image"></i> Gallery</a></li>
                    <li><a href="/premium.html"><i data-feather="star"></i> Premium</a></li>
                    <li><a href="/help.html"><i data-feather="help-circle"></i> Help</a></li>
                </ul>
            </nav>
        `;
    }
}

customElements.define('custom-navbar', CustomNavbar);