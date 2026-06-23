// BANCOS DE DADOS UNIFICADOS COM PARÂMETROS ADICIONAIS EXIGIDOS
let GAMES_DATABASE = [
    { id: 1, name: "Pokemon Infinite Fusion", category: "AVENTURA", description: "Explore planetas desconhecidos e colete recursos espaciais.", author: "Ana Clara", class: "9º Ano A", school: "Escola Estelar", views: 1200, likes: 85, favorites: 30, plays: 1500, date: "12/06/2026", status: "Aprovado", rating: 4.8, image: "https://tavernf.github.io/scratchFetec/Pokemon.png", featured: false, tags: ["FUSÃO", "POKEMON"], link: "https://scratch.mit.edu/projects/1070193438/fullscreen/" },

    { id: 2, name: "Batman Joker's Maze", category: "HEROI", description: "Teste seus conhecimentos sobre tecnologia e a FETEC.", author: "Bruno Silva", class: "8º Ano B", school: "Colégio Tech", views: 950, likes: 60, favorites: 25, plays: 1100, date: "11/06/2026", status: "Aprovado", rating: 4.5, image: "https://tavernf.github.io/scratchFetec/Batman.png", featured: false, tags: ["HEROI", "DC"], link: "https://scratch.mit.edu/projects/1066982033/fullscreen/" },

    { id: 3, name: "Gênio Quiz", category: "QUIZ", description: "Faça experimentos químicos virtuais e veja as reações.", author: "Carla Souza", class: "7º Ano C", school: "Inst. Científico", views: 1500, likes: 120, favorites: 45, plays: 2000, date: "10/06/2026", status: "Aprovado", rating: 4.9, image: "https://tavernf.github.io/scratchFetec/Genio%20quiz.png", featured: true, tags: ["CONHECIMENTO", "DESAFIO"], link: "https://scratch.mit.edu/projects/1070681588/fullscreen/" },

    { id: 4, name: "Sonic e Mario", category: "AVENTURA", description: "Resolva problemas complexos para conquistar territórios.", author: "Daniel Oliveira", class: "9º Ano B", school: "Academia de Lógica", views: 800, likes: 50, favorites: 15, plays: 900, date: "09/06/2026", status: "Aprovado", rating: 4.2, image: "https://tavernf.github.io/scratchFetec/Fogoagua.png", featured: false, tags: ["PLATAFORMA", "CLÁSSICO"], link: "https://scratch.mit.edu/projects/1070685533/fullscreen/" },

    { id: 5, name: "Spongebob Flight", category: "AVENTURA", description: "Siga o ritmo das estrelas e crie sua própria melodia.", author: "Eduarda Lima", class: "8º Ano A", school: "Escola de Artes", views: 2200, likes: 200, favorites: 80, plays: 3000, date: "08/06/2026", status: "Aprovado", rating: 5.0, image: "https://tavernf.github.io/scratchFetec/Sponja.png", featured: true, tags: ["SPONGEBOB", "AVENTURA"], link: "https://scratch.mit.edu/projects/1063847562/fullscreen/" },

    { id: 6, name: "Angry Birds Hallowen", category: "DEFESA", description: "Proteja a natureza contra invasores e poluição.", author: "Felipe Santos", class: "6º Ano A", school: "Escola Verde", views: 1100, likes: 75, favorites: 28, plays: 1400, date: "07/06/2026", status: "Aprovado", rating: 4.6, image: "https://tavernf.github.io/scratchFetec/Angry.png", featured: false, tags: ["DEFESA"], link: "https://scratch.mit.edu/projects/1062913475/fullscreen/" },

    { id: 7, name: "Super Minecraft Jump", category: "EXPLORAÇÃO", description: "Construa uma cidade equilibrando recursos e ecologia.", author: "Gabriela Rocha", class: "9º Ano C", school: "Colégio Eco", views: 1300, likes: 95, favorites: 35, plays: 1600, date: "06/06/2026", status: "Aprovado", rating: 4.7, image: "https://tavernf.github.io/scratchFetec/Mine.png", featured: false, tags: ["MINECRAFT", "EXPLORAÇÃO"], link: "https://scratch.mit.edu/projects/1061725893/fullscreen/" },

    { id: 8, name: "Ghetto Heroes", category: "AÇÃO", description: "Lidere a primeira colônia humana no planeta vermelho.", author: "Hugo Ferreira", class: "8º Ano C", school: "Espaço Futuro", views: 1800, likes: 150, favorites: 55, plays: 2500, date: "05/06/2026", status: "Aprovado", rating: 4.9, image: "https://tavernf.github.io/scratchFetec/Getto.png", featured: false, tags: ["RUA", "RUA"], link: "https://scratch.mit.edu/projects/1060634821/fullscreen/" },

    { id: 9, name: "Dark Ness", category: "TERROR", description: "Corra contra o tempo para fugir de uma erupção iminente.", author: "Isabela Costa", class: "7º Ano A", school: "Escola Radical", views: 1600, likes: 110, favorites: 40, plays: 2100, date: "04/06/2026", status: "Aprovado", rating: 4.4, image: "https://tavernf.github.io/scratchFetec/Dark.png", featured: false, tags: ["TERROR", "EXPLORAÇÃO"], link: "https://scratch.mit.edu/projects/1059512648/fullscreen/" },

    { id: 10, name: "Tetris", category: "CLÁSSICO", description: "Responda perguntas sobre o sistema solar e avance.", author: "João Pedro", class: "6º Ano B", school: "Pequenos Gênios", views: 900, likes: 55, favorites: 20, plays: 1000, date: "03/06/2026", status: "Aprovado", rating: 4.3, image: "https://tavernf.github.io/scratchFetec/Tetris.png", featured: false, tags: ["CLÁSSICO", "RÁPIDO"], link: "https://scratch.mit.edu/projects/1058401729/fullscreen/" },

    { id: 11, name: "Minecraft 2D", category: "SOBREVIVÊNCIA", description: "Vença a corrida respondendo fatos científicos rápidos.", author: "Larissa Melo", class: "8º Ano B", school: "Liceu Tech", views: 1400, likes: 105, favorites: 38, plays: 1800, date: "02/06/2026", status: "Aprovado", rating: 4.7, image: "https://tavernf.github.io/scratchFetec/minecraft.png", featured: false, tags: ["CONSTRUÇÃO", "SOBREVIVÊNCIA"], link: "https://scratch.mit.edu/projects/1057289356/fullscreen/" },

    { id: 12, name: "Mortal Kombat", category: "LUTA", description: "Repita as sequências sonoras para vencer o desafio.", author: "Murilo Gomes", class: "7º Ano B", school: "Som & Vida", views: 1150, likes: 80, favorites: 32, plays: 1450, date: "01/06/2026", status: "Aprovado", rating: 4.5, image: "https://tavernf.github.io/scratchFetec/mortal.png", featured: false, tags: ["AÇÃO", "LUTA"], link: "https://scratch.mit.edu/projects/1056178945/fullscreen/" },
];

let STUDENTS_DATABASE = [
    { id: 1, name: "Sofia Reis", class: "7º Ano B", school: "Escola Central", games: 1, role: "Aluno", status: "Ativo" },
    { id: 2, name: "Lucas Mendes", class: "8º Ano A", school: "SESI Pinheiros", games: 2, role: "Aluno", status: "Ativo" },
    { id: 3, name: "Beatriz Silveira", class: "N/A", school: "FETEC TI", games: 0, role: "Administrador", status: "Ativo" }
];

let SCHOOLS_DATABASE = [
    { id: 1, name: "SESI Pinheiros", city: "São Paulo", director: "Claudio Barbosa", students: 450, projects: 12 },
    { id: 2, name: "Escola Municipal Central", city: "Curitiba", director: "Maria de Souza", students: 600, projects: 8 }
];

let PROFESSORS_DATABASE = [
    { id: 1, name: "Roberto Silveira", subject: "Robótica", school: "SESI Pinheiros", role: "Professor", status: "Homologado" },
    { id: 2, name: "Fernanda Costa", subject: "Matemática", school: "Escola Municipal Central", role: "Professor", status: "Homologado" }
];

let ASSETS_DATABASE = [
    { name: "fundo_espaco.jpg", type: "Imagem", size: "2.5 MB", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=150" }
];

let ACTIVITIES_LOG = [
    { text: "Novo jogo enviado para moderação", detail: '"Viagem Celular" por Mateus Silva.', date: "Hoje, 11:20" },
    { text: "Jogo aprovado pelo moderador", detail: '"Cyber Cidade" de Lucas Mendes.', date: "Ontem, 16:40" },
    { text: "Novo aluno credenciado na rede", detail: "Felipe Ramos associado à Escola Adventista.", date: "Há 2 dias" }
];

let favorites = JSON.parse(localStorage.getItem('fetec_scratch_favorites')) || [];
let currentFilter = 'Todos';
let searchQuery = '';
let activeGameInterval = null;
let gameScore = 0;
let activeSimulationGameId = null;

// INICIALIZAÇÃO
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('dark-mode') === 'true') {
        document.documentElement.classList.add('dark');
    }
    renderCategoryFilters();
    renderGames();
    renderFavList();
    updateFavBadges();
    renderFeaturedGame();
    setupScrollAnimations();
});

// TOAST SYSTEM
function showToast(message, type = "success") {
    const toast = document.getElementById('customToast');
    const toastMsg = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');

    toastMsg.innerText = message;
    if (type === "success") {
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-check text-scratch-orange text-lg"></i>`;
    } else {
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-exclamation text-red-500 text-lg"></i>`;
    }

    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3000);
}

// TEMA CLARO/ESCURO
function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('dark-mode', isDark);
    showToast(isDark ? "Modo escuro ativado." : "Modo claro ativado.", "success");
}

// CONTROLADORES DE MENU
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('hidden');
}

function toggleAdminSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const overlay = document.getElementById('adminSidebarOverlay');
    
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

function toggleFavSidebar() {
    document.getElementById('favSidebar').classList.toggle('translate-x-full');
}

// PÚBLICO: FILTROS CATEGORIAS
function renderCategoryFilters() {
    const container = document.getElementById('categoryFilters');
    const categories = ["Todos", "Aventura", "Quiz", "Música", "Ciências", "Estratégia"];
    
    container.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        const isActive = currentFilter === cat;
        btn.className = isActive 
            ? "px-6 py-2.5 text-xs font-bold rounded-xl bg-scratch-orange text-white shadow-glow transform scale-105 transition-all"
            : "px-6 py-2.5 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-all border border-slate-100 dark:border-slate-800 shadow-sm";
        btn.innerText = cat;
        btn.onclick = () => {
            currentFilter = cat;
            renderCategoryFilters();
            renderGames();
        };
        container.appendChild(btn);
    });
}

// DESTAQUE PÚBLICO
function renderFeaturedGame() {
    const card = document.getElementById('featuredGameCard');
    const featuredGame = GAMES_DATABASE.find(g => g.featured && g.status === 'Aprovado') || GAMES_DATABASE[0];

    if (!featuredGame) {
        card.innerHTML = `<p class="text-slate-400">Nenhum destaque configurado.</p>`;
        return;
    }

    const isFav = favorites.includes(featuredGame.id);
    const favIcon = isFav ? "fa-solid fa-heart text-red-500" : "fa-regular fa-heart text-slate-400 hover:text-red-500";

    card.innerHTML = `
        <div class="w-full lg:w-1/2">
            <div class="relative rounded-2xl overflow-hidden aspect-video bg-slate-900 group shadow-md">
                <div class="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <button onclick="openGame(${featuredGame.id})" class="w-14 h-14 bg-scratch-orange text-white rounded-full flex items-center justify-center shadow-glow">
                        <i class="fa-solid fa-play ml-1"></i>
                    </button>
                </div>
                <img src="${featuredGame.image}" class="w-full h-full object-cover">
            </div>
        </div>
        <div class="w-full lg:w-1/2 space-y-6">
            <div class="flex flex-wrap items-center gap-2">
                <span class="bg-scratch-orange/10 text-scratch-orange text-xs font-extrabold px-3 py-1 rounded-full uppercase">${featuredGame.category}</span>
                <span class="bg-amber-100 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center gap-1">
                    <i class="fa-solid fa-award"></i> Destaque Oficial
                </span>
            </div>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">${featuredGame.name}</h3>
            <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">${featuredGame.description}</p>
            <div class="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs">AS</div>
                <div>
                    <p class="text-[10px] text-slate-400">Criado por</p>
                    <p class="text-xs font-bold text-slate-800 dark:text-white">${featuredGame.author} &bull; ${featuredGame.class} (${featuredGame.school})</p>
                </div>
            </div>
            <div class="flex gap-4">
                <button onclick="openGame(${featuredGame.id})" class="flex-1 py-3.5 bg-scratch-orange text-white font-bold rounded-2xl shadow-glow">
                    Jogar Agora
                </button>
                <button onclick="toggleFavorite(${featuredGame.id}, '${featuredGame.name}')" class="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <i class="${favIcon} text-xl"></i>
                </button>
            </div>
        </div>
    `;
}

// CATÁLOGO PÚBLICO
function renderGames() {
    const grid = document.getElementById('gamesGrid');
    grid.innerHTML = '';

    const approvedGames = GAMES_DATABASE.filter(game => game.status === 'Aprovado');

    const filteredGames = approvedGames.filter(game => {
        const matchesCategory = currentFilter === 'Todos' || game.category.toLowerCase() === currentFilter.toLowerCase();
        const q = searchQuery.toLowerCase();
        const matchesSearch = game.name.toLowerCase().includes(q) || 
                              game.author.toLowerCase().includes(q) ||
                              game.category.toLowerCase().includes(q) ||
                              game.description.toLowerCase().includes(q) ||
                              (game.tags && game.tags.some(tag => tag.toLowerCase().includes(q)));
        return matchesCategory && matchesSearch;
    });

    document.getElementById('resultsCount').innerText = `Exibindo ${filteredGames.length} ${filteredGames.length === 1 ? 'jogo' : 'jogos'}`;

    filteredGames.forEach(game => {
        const isFav = favorites.includes(game.id);
        const favClass = isFav ? 'text-red-500 bg-red-50 dark:bg-red-950/20' : 'text-slate-400 hover:text-red-500';
        const favIcon = isFav ? 'fa-solid fa-heart' : 'fa-regular fa-heart';

        const card = document.createElement('div');
        card.id = `game-card-${game.id}`;
        card.className = "glass-card rounded-[24px] overflow-hidden p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between group transition-all duration-500";
        
        // Gerar chips de tags se existirem
        let tagsHtml = '';
        if (game.tags) {
            tagsHtml = `<div class="flex flex-wrap gap-1 mt-2">
                ${game.tags.map(tag => `<span class="text-[8px] font-bold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 uppercase">#${tag}</span>`).join('')}
            </div>`;
        }

        card.innerHTML = `
            <div>
                <div class="relative h-44 rounded-xl overflow-hidden bg-slate-900 mb-4">
                    <span class="absolute top-2.5 left-2.5 bg-slate-900/80 text-white text-[9px] font-extrabold px-2 py-1 rounded-md uppercase tracking-wider z-10">${game.category}</span>
                    <img src="${game.image}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <div class="space-y-1.5 px-1">
                    <div class="flex justify-between items-start gap-2">
                        <h4 class="font-extrabold text-slate-900 dark:text-white text-sm tracking-tight leading-snug truncate">${game.name}</h4>
                        <span class="text-amber-500 text-[11px] font-bold flex-shrink-0"><i class="fa-solid fa-star"></i> ${game.rating}</span>
                    </div>
                    <p class="text-[10px] text-slate-400 font-bold">Por: ${game.author} (${game.class})</p>
                    <p class="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed line-clamp-2">${game.description}</p>
                    ${tagsHtml}
                </div>
            </div>
            <div class="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 px-1">
                <span class="text-[10px] text-slate-400"><i class="fa-regular fa-eye mr-1"></i>${game.views} acessos</span>
                <div class="flex gap-2">
                    <button onclick="toggleFavorite(${game.id}, '${game.name}')" class="p-2 rounded-full border border-slate-100 dark:border-slate-700 ${favClass} transition-colors text-xs">
                        <i class="${favIcon}"></i>
                    </button>
                    <button onclick="openGame(${game.id})" class="bg-scratch-orange text-white hover:bg-scratch-orangeHover font-bold px-4 py-2 rounded-xl text-xs transition-colors">
                        Jogar
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function surpriseMe() {
    const approved = GAMES_DATABASE.filter(g => g.status === 'Aprovado');
    if (approved.length === 0) return;
    
    // Resetar filtros para garantir que o jogo apareça
    currentFilter = 'Todos';
    searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderCategoryFilters();
    renderGames();

    const rand = approved[Math.floor(Math.random() * approved.length)];
    const cardId = `game-card-${rand.id}`;
    const cardElement = document.getElementById(cardId);

    if (cardElement) {
        // Scroll suave até o card
        cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Animação de destaque
        cardElement.classList.add('ring-4', 'ring-scratch-orange', 'scale-105', 'shadow-glow', 'z-20');
        
        showToast(`Sorteamos para você: ${rand.name}!`, "success");

        setTimeout(() => {
            cardElement.classList.remove('ring-4', 'ring-scratch-orange', 'scale-105', 'shadow-glow', 'z-20');
        }, 3000);
    } else {
        // Caso o card não esteja no grid por algum motivo (filtro), abre direto
        openGame(rand.id);
    }
}

function filterGames() {
    searchQuery = document.getElementById('searchInput').value.toLowerCase();
    renderGames();
}

function updateFavBadges() {
    const badge = document.getElementById('favBadge');
    badge.innerText = favorites.length;
    if (favorites.length > 0) {
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

function renderFavList() {
    const list = document.getElementById('favList');
    document.getElementById('favCountSide').innerText = `(${favorites.length})`;

    if (favorites.length === 0) {
        list.innerHTML = `
            <div class="text-center py-12 text-slate-400">
                <i class="fa-regular fa-folder-open text-4xl mb-3 block"></i>
                <p class="text-sm">Nenhum favorito selecionado.</p>
            </div>
        `;
        return;
    }

    list.innerHTML = '';
    favorites.forEach(id => {
        const game = GAMES_DATABASE.find(g => g.id === id);
        if (!game) return;

        const item = document.createElement('div');
        item.className = "flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700";
        item.innerHTML = `
            <img src="${game.image}" class="w-12 h-12 rounded-xl object-cover">
            <div class="flex-1 min-w-0">
                <h4 class="font-bold text-slate-800 dark:text-white text-xs truncate">${game.name}</h4>
                <p class="text-[10px] text-slate-400">${game.author}</p>
            </div>
            <button onclick="toggleFavorite(${game.id}, '${game.name}')" class="p-2 text-red-500">
                <i class="fa-solid fa-trash-can text-sm"></i>
            </button>
        `;
        list.appendChild(item);
    });
}

function clearAllFavorites() {
    favorites = [];
    localStorage.setItem('fetec_scratch_favorites', JSON.stringify(favorites));
    updateFavBadges();
    renderGames();
    renderFavList();
    renderFeaturedGame();
    showToast("Todos os favoritos foram limpos.", "success");
}


// ==================== SEÇÃO ADMINISTRATIVA PREMIUM MOBILE ====================

function openLoginModal() {
    document.getElementById('adminLoginModal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('adminLoginModal').classList.add('hidden');
}

function handleLoginSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPassword').value;

    if (email === "admin@fetec.com.br" && pass === "admin123") {
        closeLoginModal();
        document.getElementById('public-interface').classList.add('hidden');
        document.getElementById('admin-interface').classList.remove('hidden');
        
        showToast("Conexão Administrativa Segura SSH Estabelecida.", "success");
        showAdminPage('dashboard');
    } else {
        showToast("Erro: Credenciais administrativas incorretas.", "error");
    }
}

function exitAdmin() {
    document.getElementById('admin-interface').classList.add('hidden');
    document.getElementById('public-interface').classList.remove('hidden');
    showToast("Sessão administrativa finalizada.", "success");
    
    renderGames();
    renderFeaturedGame();
}

// ALTERNAR ABAS DO ADMIN
function showAdminPage(pageId) {
    const pages = ["dashboard", "jogos", "alunos", "escolas", "professores", "moderacao", "relatorios", "arquivos", "configuracoes"];
    pages.forEach(p => {
        const domPage = document.getElementById(`admin-page-${p}`);
        if (domPage) domPage.classList.add('hidden');
    });

    const activePage = document.getElementById(`admin-page-${pageId}`);
    if (activePage) activePage.classList.remove('hidden');

    const navItems = document.querySelectorAll('.nav-admin-item');
    navItems.forEach(item => {
        item.className = "nav-admin-item flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all";
    });

    const activeNav = document.getElementById(`nav-admin-${pageId}`);
    if (activeNav) {
        activeNav.className = "nav-admin-item active flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold bg-scratch-orange text-white transition-all";
    }

    // Fechamento de gaveta lateral no mobile
    if (window.innerWidth < 1024) {
        const sidebar = document.getElementById('adminSidebar');
        const overlay = document.getElementById('adminSidebarOverlay');
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }

    // Atualização de dados da página
    if (pageId === 'dashboard') updateAdminAnalytics();
    if (pageId === 'jogos') renderAdminGamesList();
    if (pageId === 'alunos') renderAdminStudentsList();
    if (pageId === 'escolas') renderAdminSchoolsList();
    if (pageId === 'professores') renderAdminProfessorsList();
    if (pageId === 'moderacao') renderAdminModerationList();
    if (pageId === 'arquivos') renderAdminMediaLibrary();
}

// BUSCA GLOBAL FIXA (Pesquisa em tempo real de qualquer item)
function handleGlobalSearch() {
    const query = document.getElementById('adminGlobalSearch').value.toLowerCase();
    if (!query) return;

    showToast(`Pesquisando por: "${query}" no banco de dados...`, "success");
}

// SISTEMA DE NÍVEL DE ACESSO
function changeAccessRole() {
    const role = document.getElementById('userAccessRole').value;
    showToast(`Nível de acesso alterado temporariamente para: ${role}`, "success");
}

// ATUALIZAÇÃO ANALYTICS GERAL
function updateAdminAnalytics() {
    const approved = GAMES_DATABASE.filter(g => g.status === 'Aprovado').length;
    const pending = GAMES_DATABASE.filter(g => g.status === 'Pendente').length;

    document.getElementById('stat-active-games').innerText = approved;
    document.getElementById('stat-favs').innerText = favorites.length;
    document.getElementById('stat-pending').innerText = pending;

    // Renderizar categorias
    const catContainer = document.getElementById('categoriesAnalytics');
    catContainer.innerHTML = '';

    const categories = ["Aventura", "Quiz", "Música", "Ciências", "Estratégia"];
    categories.forEach(cat => {
        const count = GAMES_DATABASE.filter(g => g.category === cat).length;
        const total = GAMES_DATABASE.length;
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;

        const item = document.createElement('div');
        item.innerHTML = `
            <div class="flex justify-between text-xs font-bold mb-1">
                <span>${cat}</span>
                <span>${pct}% (${count} projetos)</span>
            </div>
            <div class="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden">
                <div class="bg-scratch-orange h-full rounded-full" style="width: ${pct}%;"></div>
            </div>
        `;
        catContainer.appendChild(item);
    });

    // Atividades Recentes
    const activityContainer = document.getElementById('adminRecentActivities');
    activityContainer.innerHTML = '';
    ACTIVITIES_LOG.forEach(act => {
        const div = document.createElement('div');
        div.className = "p-3 bg-slate-50 dark:bg-slate-850 rounded-xl flex justify-between items-center text-xs";
        div.innerHTML = `
            <div>
                <p class="font-bold text-slate-800 dark:text-white">${act.text}</p>
                <p class="text-[10px] text-slate-400">${act.detail}</p>
            </div>
            <span class="text-[9px] text-slate-400 font-semibold">${act.date}</span>
        `;
        activityContainer.appendChild(div);
    });
}

// RENDER DE JOGOS ADMIN (Cards no Mobile e Tabela no Desktop)
function renderAdminGamesList() {
    const container = document.getElementById('adminGamesListContainer');
    container.innerHTML = '';

    GAMES_DATABASE.forEach(game => {
        const statusColor = game.status === 'Aprovado' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
        const featIcon = game.featured ? 'fa-solid fa-star text-amber-500' : 'fa-regular fa-star text-slate-400';
        
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3";
        card.innerHTML = `
            <div class="flex justify-between items-start gap-4">
                <div class="flex items-center gap-3">
                    <img src="${game.image}" class="w-12 h-10 rounded-lg object-cover">
                    <div>
                        <h5 class="font-bold text-xs">${game.name}</h5>
                        <p class="text-[10px] text-slate-400">${game.author} &bull; ${game.school}</p>
                    </div>
                </div>
                <span class="${statusColor} text-[9px] font-bold px-2.5 py-0.5 rounded-full flex-shrink-0">${game.status}</span>
            </div>

            <!-- Métricas do Jogo -->
            <div class="grid grid-cols-4 gap-2 text-center py-2 bg-slate-50 dark:bg-slate-850 rounded-xl text-[9px] font-bold">
                <div>
                    <span class="block text-slate-400 text-[8px]">Views</span>
                    <span>${game.views}</span>
                </div>
                <div>
                    <span class="block text-slate-400 text-[8px]">Likes</span>
                    <span>${game.likes}</span>
                </div>
                <div>
                    <span class="block text-slate-400 text-[8px]">Favoritos</span>
                    <span>${game.favorites}</span>
                </div>
                <div>
                    <span class="block text-slate-400 text-[8px]">Enviado</span>
                    <span>${game.date}</span>
                </div>
            </div>

            <div class="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <span class="bg-scratch-blue/10 text-scratch-blue text-[9px] font-bold px-2 py-0.5 rounded uppercase">${game.category}</span>
                <div class="flex gap-2">
                    <button onclick="toggleFeatureGame(${game.id})" class="text-slate-400 p-1" title="Destaque"><i class="${featIcon}"></i></button>
                    <button onclick="toggleApproveGame(${game.id})" class="text-emerald-500 font-bold p-1" title="Mudar Status">Aprovar/Rejeitar</button>
                    <button onclick="editAdminGame(${game.id})" class="text-scratch-blue font-bold p-1">Editar</button>
                    <button onclick="deleteAdminGame(${game.id})" class="text-red-500 font-bold p-1">Remover</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ALUNOS LIST
function renderAdminStudentsList() {
    const container = document.getElementById('adminStudentsListContainer');
    container.innerHTML = '';

    STUDENTS_DATABASE.forEach(stud => {
        const statusColor = stud.status === 'Ativo' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2";
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="font-bold text-xs text-slate-800 dark:text-white">${stud.name}</span>
                <span class="${statusColor} text-[9px] font-bold px-2.5 py-0.5 rounded-full">${stud.status}</span>
            </div>
            <p class="text-[10px] text-slate-400">${stud.class} &bull; ${stud.school}</p>
            <div class="flex justify-between items-center pt-2 border-t border-slate-50 dark:border-slate-800 text-xs">
                <span class="font-bold text-slate-600 dark:text-slate-300">${stud.games} jogos cadastrados</span>
                <div class="flex gap-2">
                    <button onclick="deleteStudent(${stud.id})" class="text-red-500 font-bold">Remover</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ESCOLAS LIST
function renderAdminSchoolsList() {
    const container = document.getElementById('adminSchoolsListContainer');
    container.innerHTML = '';

    SCHOOLS_DATABASE.forEach(sch => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between h-40";
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h5 class="font-bold text-sm text-slate-800 dark:text-white">${sch.name}</h5>
                    <p class="text-[10px] text-slate-400"><i class="fa-solid fa-location-dot"></i> ${sch.city} &bull; Diretor: ${sch.director}</p>
                </div>
                <span class="w-8 h-8 rounded-xl bg-scratch-blue/10 text-scratch-blue flex items-center justify-center text-xs"><i class="fa-solid fa-school"></i></span>
            </div>
            <div class="flex justify-between items-center pt-3 border-t border-slate-50 dark:border-slate-855">
                <div class="flex gap-4 text-xs font-semibold">
                    <div>
                        <span class="block text-slate-400 text-[9px]">Alunos</span>
                        <span class="text-slate-800 dark:text-white">${sch.students}</span>
                    </div>
                </div>
                <button onclick="deleteSchool(${sch.id})" class="text-xs text-red-500 font-bold">Excluir</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// PROFESSORES LIST
function renderAdminProfessorsList() {
    const container = document.getElementById('adminProfessorsListContainer');
    container.innerHTML = '';

    PROFESSORS_DATABASE.forEach(prof => {
        const statusColor = prof.status === 'Homologado' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2";
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="font-bold text-xs text-slate-800 dark:text-white">${prof.name}</span>
                <span class="${statusColor} text-[9px] font-bold px-2 py-0.5 rounded-full">${prof.status}</span>
            </div>
            <p class="text-[10px] text-slate-400">${prof.subject} &bull; ${prof.school}</p>
            <div class="flex justify-end gap-2 pt-2 border-t border-slate-50 dark:border-slate-800">
                <button onclick="deleteProfessor(${prof.id})" class="text-xs text-red-500 font-bold">Remover</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// MODERAÇÃO LIST
function renderAdminModerationList() {
    const container = document.getElementById('moderationList');
    container.innerHTML = '';

    const pending = GAMES_DATABASE.filter(g => g.status === 'Pendente');
    if (pending.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12 text-slate-400 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
                <i class="fa-solid fa-circle-check text-4xl mb-3 text-emerald-500 block"></i>
                <p class="text-sm">Parabéns! Todos os lançamentos foram revisados e moderados.</p>
            </div>
        `;
        return;
    }

    pending.forEach(game => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4";
        card.innerHTML = `
            <div class="flex items-center gap-3">
                <img src="${game.image}" class="w-12 h-10 rounded-lg object-cover">
                <div>
                    <h5 class="font-bold text-xs">${game.name}</h5>
                    <p class="text-[10px] text-slate-400">${game.author} &bull; ${game.school}</p>
                </div>
            </div>
            <div class="flex gap-2 w-full sm:w-auto">
                <button onclick="approveAdminGame(${game.id})" class="flex-1 sm:flex-none bg-emerald-500 text-white text-[10px] font-bold px-3 py-2 rounded-lg transition-colors">Aprovar</button>
                <button onclick="deleteAdminGame(${game.id})" class="flex-1 sm:flex-none bg-red-500 text-white text-[10px] font-bold px-3 py-2 rounded-lg transition-colors">Rejeitar</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// MEDIA LIBRARY
function renderAdminMediaLibrary() {
    const container = document.getElementById('adminMediaLibrary');
    container.innerHTML = '';

    ASSETS_DATABASE.forEach(asset => {
        const item = document.createElement('div');
        item.className = "bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-2";
        item.innerHTML = `
            <img src="${asset.url}" class="w-full h-24 object-cover rounded-xl">
            <p class="text-[10px] font-bold truncate">${asset.name}</p>
        `;
        container.appendChild(item);
    });
}

// CADASTRO GERAL DE ITENS
function openNewStudentForm() {
    openGenericModal('student', 'Cadastrar Novo Aluno', `
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Nome Completo *</label>
            <input type="text" id="gName" required class="w-full bg-slate-50 dark:bg-slate-850 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Escola *</label>
            <input type="text" id="gSchool" required class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Turma *</label>
            <input type="text" id="gClass" required placeholder="Ex: 8º Ano B" class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
    `);
}

function openNewSchoolForm() {
    openGenericModal('school', 'Credenciar Nova Escola', `
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Nome do Colégio *</label>
            <input type="text" id="gName" required class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Cidade *</label>
            <input type="text" id="gCity" required class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Diretor Geral *</label>
            <input type="text" id="gDirector" required class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
    `);
}

function openNewProfessorForm() {
    openGenericModal('professor', 'Acreditar Novo Professor', `
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Nome Completo *</label>
            <input type="text" id="gName" required class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Disciplina *</label>
            <input type="text" id="gSubject" required placeholder="Ex: Matemática, Robótica" class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
        <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Escola Vinculada *</label>
            <input type="text" id="gSchool" required class="w-full bg-slate-50 dark:bg-slate-855 rounded-xl px-4 py-2.5 text-xs focus:outline-none dark:text-slate-100">
        </div>
    `);
}

function openGenericModal(type, title, fieldsHtml) {
    document.getElementById('genericFormType').value = type;
    document.getElementById('genericFormTitle').innerText = title;
    document.getElementById('genericFormFields').innerHTML = fieldsHtml;
    document.getElementById('genericFormModal').classList.remove('hidden');
}

function closeGenericFormModal() {
    document.getElementById('genericFormModal').classList.add('hidden');
}

function handleGenericSubmit(event) {
    event.preventDefault();
    const type = document.getElementById('genericFormType').value;
    const name = document.getElementById('gName').value;

    if (type === 'student') {
        const school = document.getElementById('gSchool').value;
        const cls = document.getElementById('gClass').value;
        STUDENTS_DATABASE.push({ id: STUDENTS_DATABASE.length + 1, name, class: cls, school, games: 0, status: 'Ativo' });
        ACTIVITIES_LOG.unshift({ text: "Novo aluno cadastrado", detail: `Inscrição confirmada de ${name}`, date: "Agora" });
        showToast(`Aluno "${name}" cadastrado com sucesso!`, "success");
        renderAdminStudentsList();
    } else if (type === 'school') {
        const city = document.getElementById('gCity').value;
        const director = document.getElementById('gDirector').value;
        SCHOOLS_DATABASE.push({ id: SCHOOLS_DATABASE.length + 1, name, city, director, students: 0, projects: 0 });
        ACTIVITIES_LOG.unshift({ text: "Nova escola cadastrada", detail: `Inscrição confirmada de ${name}`, date: "Agora" });
        showToast(`Escola "${name}" credenciada na FETEC!`, "success");
        renderAdminSchoolsList();
    } else if (type === 'professor') {
        const subject = document.getElementById('gSubject').value;
        const school = document.getElementById('gSchool').value;
        PROFESSORS_DATABASE.push({ id: PROFESSORS_DATABASE.length + 1, name, subject, school, status: 'Homologado' });
        showToast(`Professor "${name}" homologado com sucesso!`, "success");
        renderAdminProfessorsList();
    }

    closeGenericFormModal();
    updateAdminAnalytics();
}

// DELEÇÃO DE CADASTROS ADMIN
function deleteStudent(id) {
    STUDENTS_DATABASE = STUDENTS_DATABASE.filter(s => s.id !== id);
    renderAdminStudentsList();
    showToast("Cadastro de aluno removido.", "success");
}

function deleteSchool(id) {
    SCHOOLS_DATABASE = SCHOOLS_DATABASE.filter(s => s.id !== id);
    renderAdminSchoolsList();
    showToast("Escola descredenciada do sistema.", "success");
}

function deleteProfessor(id) {
    PROFESSORS_DATABASE = PROFESSORS_DATABASE.filter(p => p.id !== id);
    renderAdminProfessorsList();
    showToast("Professor removido do banco de dados.", "success");
}

// CONTROLE STATUS E DESTAQUE JOGOS
function toggleFeatureGame(id) {
    GAMES_DATABASE.forEach(game => {
        if (game.id === id) {
            game.featured = !game.featured;
            showToast(`Status de Destaque de: ${game.name} alterado.`, "success");
        } else if (game.featured) {
            game.featured = false;
        }
    });
    renderAdminGamesList();
    renderFeaturedGame();
}

function toggleApproveGame(id) {
    const index = GAMES_DATABASE.findIndex(g => g.id === id);
    if (index !== -1) {
        const cur = GAMES_DATABASE[index].status;
        GAMES_DATABASE[index].status = cur === 'Aprovado' ? 'Pendente' : 'Aprovado';
        showToast(`Status do projeto alterado para: ${GAMES_DATABASE[index].status}`, "success");
        
        ACTIVITIES_LOG.unshift({ text: "Jogo atualizado", detail: `Status de "${GAMES_DATABASE[index].name}" mudou para ${GAMES_DATABASE[index].status}`, date: "Agora" });
        renderAdminGamesList();
        renderGames();
        renderFeaturedGame();
        updateAdminAnalytics();
    }
}

function approveAdminGame(id) {
    const idx = GAMES_DATABASE.findIndex(g => g.id === id);
    if (idx !== -1) {
        GAMES_DATABASE[idx].status = 'Aprovado';
        showToast(`Projeto "${GAMES_DATABASE[idx].name}" aprovado e publicado!`, "success");
        renderAdminModerationList();
        renderGames();
    }
}

function deleteAdminGame(id) {
    if (confirm("⚠️ Confirmar exclusão irreversível deste jogo da plataforma?")) {
        GAMES_DATABASE = GAMES_DATABASE.filter(g => g.id !== id);
        showToast("Projeto deletado do servidor.", "success");
        
        renderAdminGamesList();
        renderAdminModerationList();
        renderGames();
        renderFeaturedGame();
    }
}

// FORMULÁRIO JOGO
function openNewGameForm() {
    document.getElementById('formGameId').value = "";
    document.getElementById('formGameName').value = "";
    document.getElementById('formGameAuthor').value = "";
    document.getElementById('formGameSchool').value = "";
    document.getElementById('formGameClass').value = "";
    document.getElementById('formGameDesc').value = "";
    document.getElementById('formGameUrl').value = "";
    document.getElementById('gameFormTitle').innerText = "Cadastrar Novo Projeto";
    document.getElementById('gameFormModal').classList.remove('hidden');
}

function closeGameFormModal() {
    document.getElementById('gameFormModal').classList.add('hidden');
}

function editAdminGame(id) {
    const game = GAMES_DATABASE.find(g => g.id === id);
    if (!game) return;

    document.getElementById('formGameId').value = game.id;
    document.getElementById('formGameName').value = game.name;
    document.getElementById('formGameCategory').value = game.category;
    document.getElementById('formGameAuthor').value = game.author;
    document.getElementById('formGameSchool').value = game.school;
    document.getElementById('formGameClass').value = game.class;
    document.getElementById('formGameDesc').value = game.description;
    document.getElementById('formGameUrl').value = game.image;

    document.getElementById('gameFormTitle').innerText = "Editar Projeto Cadastrado";
    document.getElementById('gameFormModal').classList.remove('hidden');
}

function handleGameFormSubmit(event) {
    event.preventDefault();
    const id = document.getElementById('formGameId').value;
    const name = document.getElementById('formGameName').value;
    const category = document.getElementById('formGameCategory').value;
    const author = document.getElementById('formGameAuthor').value;
    const school = document.getElementById('formGameSchool').value;
    const cls = document.getElementById('formGameClass').value;
    const desc = document.getElementById('formGameDesc').value;
    const image = document.getElementById('formGameUrl').value || "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&q=80&w=600";

    if (id) {
        const idx = GAMES_DATABASE.findIndex(g => g.id == id);
        if (idx !== -1) {
            GAMES_DATABASE[idx] = { ...GAMES_DATABASE[idx], name, category, author, school, class: cls, description: desc, image };
            showToast("Projeto atualizado no banco de dados.", "success");
        }
    } else {
        const newGame = {
            id: GAMES_DATABASE.length + 1,
            name,
            category,
            description: desc,
            author,
            class: cls,
            school,
            views: 0,
            likes: 0,
            favorites: 0,
            plays: 0,
            date: "Agora",
            status: "Aprovado",
            rating: 5.0,
            image,
            featured: false
        };
        GAMES_DATABASE.push(newGame);
        showToast("Novo jogo publicado e disponível no catálogo!", "success");
    }

    closeGameFormModal();
    renderAdminGamesList();
    renderGames();
    renderFeaturedGame();
    updateAdminAnalytics();
}

// RELATÓRIOS EXPORTAÇÃO
function exportData(type) {
    showToast(`⚙️ Preparando arquivo de exportação para ${type}...`, "success");
    setTimeout(() => {
        showToast(`📥 Relatório gerado para download (${type}).`, "success");
    }, 1000);
}

// FILE DROP MOCK
function handleFileDrop(event) {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        ASSETS_DATABASE.push({
            name: files[0].name,
            type: "Imagem",
            size: "2.1 MB",
            url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=150"
        });
        renderAdminMediaLibrary();
        showToast(`Upload de "${files[0].name}" concluído com sucesso.`, "success");
    }
}

// SIMULADOR DE RESOLUÇÃO DE RESPONSIVIDADE INTERNA
function testResolution(mode) {
    const workspace = document.getElementById('adminWorkspace');
    if (mode === 'Mobile') {
        workspace.style.maxWidth = '375px';
        workspace.style.margin = '0 auto';
        showToast("Simulação de dispositivo móvel (iPhone) ativada.", "success");
    } else if (mode === 'Tablet') {
        workspace.style.maxWidth = '768px';
        workspace.style.margin = '0 auto';
        showToast("Simulação de Tablet (iPad) ativada.", "success");
    } else {
        workspace.style.maxWidth = '100%';
        workspace.style.margin = '0';
        showToast("Resolução Desktop padrão restabelecida.", "success");
    }
    renderAdminGamesList();
    renderAdminStudentsList();
    renderAdminProfessorsList();
}

function handleSaveSettings(event) {
    event.preventDefault();
    const sys = document.getElementById('cfgSystemName').value;
    showToast(`Configurações de "${sys}" salvas no Vercel.`, "success");
}

// FORMULÁRIO DE CONTATO PÚBLICO
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    const btn = document.getElementById('contactSubmitBtn');

    if (!name || !email || !message) {
        showToast("Por favor, preencha todos os campos corretamente.", "error");
        return;
    }

    const originalHtml = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
    btn.disabled = true;
    btn.classList.add('opacity-70', 'cursor-not-allowed');

    setTimeout(() => {
        showToast("Sua mensagem foi enviada com sucesso!", "success");
        document.getElementById('contactForm').reset();
        btn.innerHTML = originalHtml;
        btn.disabled = false;
        btn.classList.remove('opacity-70', 'cursor-not-allowed');
    }, 1500);
}

// Função para abrir o jogo com seu link
function openGame(gameId) {
    const game = GAMES_DATABASE.find(g => g.id === gameId);
    if (game && game.link) {
        window.open(game.link, '_blank');
    } else {
        showToast("Link do jogo não disponível ainda.", "error");
    }
}

// Funções auxiliares que podem estar faltando
function toggleFavorite(gameId, gameName) {
    const index = favorites.indexOf(gameId);
    if (index === -1) {
        favorites.push(gameId);
        showToast(`"${gameName}" adicionado aos favoritos!`, "success");
    } else {
        favorites.splice(index, 1);
        showToast(`"${gameName}" removido dos favoritos.`, "success");
    }
    localStorage.setItem('fetec_scratch_favorites', JSON.stringify(favorites));
    updateFavBadges();
    renderGames();
    renderFavList();
    renderFeaturedGame();
}

function setupScrollAnimations() {
    // Função para animar elementos ao scroll
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
}
