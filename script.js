// Minecraft Pixel Hub - JavaScript Principal
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Minecraft Pixel Hub iniciado');
    
    // Variables globales
    let currentUser = null;
    const MASTER_PASSWORD = "DevZynx321";
    
    // Elementos del DOM
    const elements = {
        menuToggle: document.getElementById('menuToggle'),
        navMenu: document.getElementById('navMenu'),
        guestUser: document.getElementById('guestUser'),
        loggedUser: document.getElementById('loggedUser'),
        uploadBtn: document.getElementById('uploadBtn'),
        uploadMainBtn: document.getElementById('uploadMainBtn'),
        logoutBtn: document.getElementById('logoutBtn'),
        exploreBtn: document.getElementById('exploreBtn'),
        postsContainer: document.getElementById('postsContainer'),
        filterBtns: document.querySelectorAll('.filter-btn'),
        postModal: document.getElementById('postModal'),
        closeModal: document.getElementById('closeModal'),
        modalCloseBtn: document.getElementById('modalCloseBtn'),
        modalDownloadBtn: document.getElementById('modalDownloadBtn')
    };
    
    // Datos de ejemplo
    const samplePosts = [
        {
            id: 1,
            title: "Better Survival Plugin",
            description: "Mejora la experiencia de supervivencia con nuevas mecánicas y objetos.",
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=200&fit=crop",
            category: "plugins",
            downloads: 850,
            views: 1250,
            author: "DevZynx",
            date: "2024-01-15",
            download_url: "https://example.com/plugin1"
        },
        {
            id: 2,
            title: "Epic Adventure Map",
            description: "Mapa de aventura con historia épica, mazmorras y jefes finales.",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop",
            category: "maps",
            downloads: 620,
            views: 980,
            author: "MapMaster",
            date: "2024-01-10",
            download_url: "https://example.com/map1"
        },
        {
            id: 3,
            title: "SkyBlock Server",
            description: "Servidor SkyBlock con economía, misiones y eventos diarios.",
            image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop",
            category: "servers",
            downloads: 1500,
            views: 2100,
            author: "ServerPro",
            date: "2024-01-05",
            download_url: "minecraft://skyblock.server.com"
        },
        {
            id: 4,
            title: "Redstone Tutorial",
            description: "Aprende redstone desde cero con este tutorial completo.",
            image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=200&fit=crop",
            category: "videos",
            downloads: 0,
            views: 3200,
            author: "RedstoneMaster",
            date: "2024-01-01",
            download_url: "https://youtube.com/watch?v=tutorial"
        },
        {
            id: 5,
            title: "Premium Hosting",
            description: "Hosting para servidores con 99.9% uptime y soporte 24/7.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop",
            category: "host",
            downloads: 300,
            views: 850,
            author: "HostPro",
            date: "2023-12-28",
            download_url: "https://hosting.com/premium"
        }
    ];
    
    // Inicialización
    init();
    
    function init() {
        setupEventListeners();
        checkAuthStatus();
        loadPosts();
    }
    
    function setupEventListeners() {
        // Menú hamburguesa
        if (elements.menuToggle) {
            elements.menuToggle.addEventListener('click', function() {
                elements.navMenu.classList.toggle('active');
            });
        }
        
        // Filtros
        elements.filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remover clase active de todos
                elements.filterBtns.forEach(b => b.classList.remove('active'));
                // Añadir al clickeado
                this.classList.add('active');
                // Filtrar posts
                const category = this.dataset.category;
                filterPosts(category);
            });
        });
        
        // Botón de subir contenido (en navbar)
        if (elements.uploadBtn) {
            elements.uploadBtn.addEventListener('click', handleUpload);
        }
        
        // Botón de subir contenido (principal)
        if (elements.uploadMainBtn) {
            elements.uploadMainBtn.addEventListener('click', handleUpload);
        }
        
        // Botón de explorar
        if (elements.exploreBtn) {
            elements.exploreBtn.addEventListener('click', function() {
                document.querySelector('.posts-container').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
        
        // Botón de logout
        if (elements.logoutBtn) {
            elements.logoutBtn.addEventListener('click', handleLogout);
        }
        
        // Modal
        if (elements.closeModal) {
            elements.closeModal.addEventListener('click', closeModal);
        }
        
        if (elements.modalCloseBtn) {
            elements.modalCloseBtn.addEventListener('click', closeModal);
        }
        
        // Descargar desde modal
        if (elements.modalDownloadBtn) {
            elements.modalDownloadBtn.addEventListener('click', handleModalDownload);
        }
        
        // Cerrar modal al hacer clic fuera
        elements.postModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
        
        // Cerrar con Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
    }
    
    function checkAuthStatus() {
        // Verificar si hay usuario en localStorage
        const savedUser = localStorage.getItem('minecraft_user');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            updateUIForLoggedUser();
        } else {
            updateUIForGuest();
        }
    }
    
    function updateUIForLoggedUser() {
        elements.guestUser.style.display = 'none';
        elements.loggedUser.style.display = 'block';
    }
    
    function updateUIForGuest() {
        elements.guestUser.style.display = 'block';
        elements.loggedUser.style.display = 'none';
    }
    
    function loadPosts() {
        // Simular carga
        setTimeout(() => {
            displayPosts(samplePosts);
        }, 500);
    }
    
    function displayPosts(posts) {
        if (!posts || posts.length === 0) {
            elements.postsContainer.innerHTML = `
                <div class="loading">
                    <i class="fas fa-box-open" style="font-size: 4rem; color: #00ff00; margin-bottom: 1rem;"></i>
                    <h3>No hay contenido disponible</h3>
                    <p>¡Sé el primero en subir contenido!</p>
                </div>
            `;
            return;
        }
        
        let html = '';
        
        posts.forEach(post => {
            html += `
                <div class="pixel-card" data-post-id="${post.id}">
                    <div class="card-header">
                        <img src="${post.image}" alt="${post.title}" 
                             onerror="this.src='https://via.placeholder.com/400x200/00ff00/000000?text=Minecraft'">
                        <span class="card-category">${post.category}</span>
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">${post.title}</h3>
                        <p class="card-description">${post.description}</p>
                        <div class="card-stats">
                            <span><i class="fas fa-eye"></i> ${post.views}</span>
                            <span><i class="fas fa-download"></i> ${post.downloads}</span>
                            <span><i class="fas fa-user"></i> ${post.author}</span>
                            <span><i class="fas fa-calendar"></i> ${post.date}</span>
                        </div>
                        <div class="card-actions">
                            <button class="card-btn btn-download" onclick="handleDownload(${post.id})">
                                <i class="fas fa-download"></i> Descargar
                            </button>
                            <button class="card-btn btn-details" onclick="showPostDetails(${post.id})">
                                <i class="fas fa-info-circle"></i> Detalles
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        elements.postsContainer.innerHTML = html;
    }
    
    function filterPosts(category) {
        if (category === 'all') {
            displayPosts(samplePosts);
            return;
        }
        
        const filtered = samplePosts.filter(post => post.category === category);
        displayPosts(filtered);
    }
    
    function handleUpload() {
        if (!currentUser) {
            // Si no hay usuario, pedir contraseña maestra
            const password = prompt("🔐 Para subir contenido, ingresa la contraseña maestra:");
            
            if (password === MASTER_PASSWORD) {
                // Crear usuario editor temporal
                currentUser = {
                    username: 'Editor',
                    isEditor: true
                };
                localStorage.setItem('minecraft_user', JSON.stringify(currentUser));
                updateUIForLoggedUser();
                alert("✅ ¡Acceso concedido! Ahora puedes subir contenido.");
                // Aquí redirigirías a la página de subida
                // window.location.href = 'upload.html';
            } else if (password) {
                alert("❌ Contraseña incorrecta. Usa: DevZynx321");
            }
        } else {
            // Usuario ya logueado, redirigir a subida
            alert("Redirigiendo a panel de subida...");
            // window.location.href = 'upload.html';
        }
    }
    
    function handleLogout() {
        localStorage.removeItem('minecraft_user');
        currentUser = null;
        updateUIForGuest();
        alert("👋 Sesión cerrada");
    }
    
    function showPostDetails(postId) {
        const post = samplePosts.find(p => p.id === postId);
        if (!post) return;
        
        // Actualizar modal
        document.getElementById('modalTitle').textContent = post.title;
        document.getElementById('modalImage').src = post.image;
        document.getElementById('modalViews').textContent = post.views;
        document.getElementById('modalDownloads').textContent = post.downloads;
        document.getElementById('modalAuthor').textContent = post.author;
        document.getElementById('modalDate').textContent = post.date;
        document.getElementById('modalDescription').textContent = post.description;
        
        // Guardar URL para descarga
        elements.modalDownloadBtn.dataset.downloadUrl = post.download_url;
        
        // Mostrar modal
        elements.postModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        elements.postModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    function handleModalDownload() {
        const url = elements.modalDownloadBtn.dataset.downloadUrl;
        if (url) {
            window.open(url, '_blank');
            alert("⬇️ Descarga iniciada");
        }
    }
    
    // Funciones globales para botones inline
    window.handleDownload = function(postId) {
        const post = samplePosts.find(p => p.id === postId);
        if (post) {
            window.open(post.download_url, '_blank');
            alert("✅ Descargando: " + post.title);
            
            // Incrementar contador (simulado)
            post.downloads++;
            const card = document.querySelector(`.pixel-card[data-post-id="${postId}"] .card-stats span:nth-child(2)`);
            if (card) {
                card.innerHTML = `<i class="fas fa-download"></i> ${post.downloads}`;
            }
        }
    };
    
    window.showPostDetails = showPostDetails;
    
    // Simular login rápido para testing
    window.quickLogin = function() {
        currentUser = {
            username: 'Tester',
            isEditor: true
        };
        localStorage.setItem('minecraft_user', JSON.stringify(currentUser));
        updateUIForLoggedUser();
        alert("✅ Logged in as Tester");
    };
    
    // Simular logout
    window.quickLogout = function() {
        handleLogout();
    };
    
    // Mostrar contraseña maestra en consola para testing
    console.log("🔑 Contraseña maestra para editores:", MASTER_PASSWORD);
    console.log("💡 Prueba rápida: quickLogin() y quickLogout() en consola");
});