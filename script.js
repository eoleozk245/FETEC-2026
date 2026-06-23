/**
 * SCRIPT PRINCIPAL FETEC SCRATCH 2026
 * Integração com Supabase para sincronização em tempo real
 * 
 * RECURSOS:
 * - Carregamento de dados do Supabase (não mais em memória)
 * - Autenticação segura via Supabase Auth
 * - Sincronização em tempo real via Realtime Subscriptions
 * - Favoritos persistentes por usuário
 */

// ==================== VARIÁVEIS GLOBAIS ====================

let GAMES_DATABASE = [];
let STUDENTS_DATABASE = [];
let SCHOOLS_DATABASE = [];
let PROFESSORS_DATABASE = [];
let ASSETS_DATABASE = [];
let ACTIVITIES_LOG = [];

let favorites = JSON.parse(localStorage.getItem('fetec_scratch_favorites')) || [];
let currentFilter = 'Todos';
let searchQuery = '';
let activeGameInterval = null;
let gameScore = 0;
let activeSimulationGameId = null;
let currentAdminUser = null;

// Subscriptions para realtime
let gamesSubscription = null;
let activitiesSubscription = null;

// ==================== INICIALIZAÇÃO ====================

window.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Iniciando aplicação FETEC Scratch 2026...');
    
    // Restaurar tema
    if (localStorage.getItem('dark-mode') === 'true') {
        document.documentElement.classList.add('dark');
    }
    
    // Carregar dados do Supabase
    await loadAllData();
    
    // Renderizar interface pública
    renderCategoryFilters();
    renderGames();
    renderFavList();
    updateFavBadges();
    renderFeaturedGame();
    setupScrollAnimations();
    
    // Inicializar sincronização em tempo real
    setupRealtimeSubscriptions();
    
    console.log('✅ Aplicação carregada com sucesso!');
});

// ==================== CARREGAMENTO DE DADOS ====================

/**
 * Carregar todos os dados do Supabase
 */
async function loadAllData() {
    try {
        console.log('📊 Carregando dados do Supabase...');
        
        // Carregar jogos (apenas aprovados para a interface pública)
        GAMES_DATABASE = await window.db.fetchApprovedGames();
        console.log(`✅ ${GAMES_DATABASE.length} jogos carregados`);
        
        // Carregar dados administrativos (se houver sessão admin)
        const adminUser = await window.db.supabase.auth.getUser();
        if (adminUser.data?.user) {
            STUDENTS_DATABASE = await window.db.fetchAllStudents();
            SCHOOLS_DATABASE = await window.db.fetchAllSchools();
            PROFESSORS_DATABASE = await window.db.fetchAllProfessors();
            ACTIVITIES_LOG = await window.db.fetchActivityLog(20);
            console.log('✅ Dados administrativos carregados');
        }
    } catch (error) {
        console.error('❌ Erro ao carregar dados:', error);
        showToast('Erro ao carregar dados do servidor.', 'error');
    }
}

// ==================== SETUP REALTIME (SINCRONIZAÇÃO) ====================

/**
 * Configurar subscriptions para sincronização em tempo real
 * Quando algum admin alterar dados, todos os usuários veem as mudanças instantaneamente
 */
async function setupRealtimeSubscriptions() {
    try {
        // Subscribe a mudanças na tabela de jogos
        gamesSubscription = window.db.subscribeToGames((payload) => {
            console.log('🔄 Sincronização de jogos:', payload.eventType);
            
            // Atualizar array local
            if (payload.eventType === 'INSERT') {
                GAMES_DATABASE.push(payload.new);
            } else if (payload.eventType === 'UPDATE') {
                const idx = GAMES_DATABASE.findIndex(g => g.id === payload.new.id);
                if (idx !== -1) GAMES_DATABASE[idx] = payload.new;
            } else if (payload.eventType === 'DELETE') {
                GAMES_DATABASE = GAMES_DATABASE.filter(g => g.id !== payload.old.id);
            }
            
            // Re-renderizar interface
            renderGames();
            renderFeaturedGame();
            if (document.getElementById('adminGamesListContainer')) {
                renderAdminGamesList();
            }
        });
        
        console.log('✅ Subscriptions de realtime configuradas');
    } catch (error) {
        console.error('❌ Erro ao configurar realtime:', error);
    }
}

// ==================== TOAST SYSTEM ====================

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

// ==================== TEMA ====================

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('dark-mode', isDark);
    showToast(isDark ? "Modo escuro ativado." : "Modo claro ativado.", "success");
}

// ==================== MENUS ====================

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

// ==================== INTERFACE PÚBLICA ====================

/**
 * FILTROS DE CATEGORIAS
 */
function renderCategoryFilters() {
    const container = document.getElementById('categoryFilters');
const categories = ["TODOS", "AVENTURA", "QUIZ", "MÚSICA", "CIÊNCIAS", "ESTRATÉGIA", "HEROI", "DEFESA", "AÇÃO", "TERROR", "CLÁSSICO", "SOBREVIVÊNCIA", "LUTA", "EXPLORAÇÃO"];
    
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

/**
 * RENDERIZAR JOGO EM DESTAQUE
 */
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

/**
 * RENDERIZAR CATÁLOGO DE JOGOS
 */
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
    
    currentFilter = 'Todos';
    searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderCategoryFilters();
    renderGames();

    const rand = approved[Math.floor(Math.random() * approved.length)];
    const cardId = `game-card-${rand.id}`;
    const cardElement = document.getElementById(cardId);

    if (cardElement) {
        cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        cardElement.classList.add('ring-4', 'ring-scratch-orange', 'scale-105', 'shadow-glow', 'z-20');
        showToast(`Sorteamos para você: ${rand.name}!`, "success");

        setTimeout(() => {
            cardElement.classList.remove('ring-4', 'ring-scratch-orange', 'scale-105', 'shadow-glow', 'z-20');
        }, 3000);
    } else {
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

// ==================== AUTENTICAÇÃO ADMIN ====================

async function openLoginModal() {
    document.getElementById('adminLoginModal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('adminLoginModal').classList.add('hidden');
}

async function handleLoginSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const btn = document.getElementById('loginBtn');
    
    // Desabilitar botão durante login
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i>Conectando...';

    try {
        const result = await window.db.loginAdmin(email, password);
        
        if (result.success) {
            currentAdminUser = result.user;
            closeLoginModal();
            
            // Carregar dados administrativos
            STUDENTS_DATABASE = await window.db.fetchAllStudents();
            SCHOOLS_DATABASE = await window.db.fetchAllSchools();
            PROFESSORS_DATABASE = await window.db.fetchAllProfessors();
            ACTIVITIES_LOG = await window.db.fetchActivityLog(20);
            
            // Carregar TODOS os jogos (incluindo pendentes)
            GAMES_DATABASE = await window.db.fetchAllGames();
            
            document.getElementById('public-interface').classList.add('hidden');
            document.getElementById('admin-interface').classList.remove('hidden');
            
            showToast("✅ Login seguro realizado! Bem-vindo ao painel admin.", "success");
            showAdminPage('dashboard');
        } else {
            showToast(`❌ Erro: ${result.error}`, "error");
        }
    } catch (error) {
        console.error('Erro de login:', error);
        showToast("❌ Erro ao conectar. Verifique suas credenciais.", "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = 'Acessar Painel Admin';
    }
}

async function exitAdmin() {
    try {
        await window.db.logoutAdmin();
        currentAdminUser = null;
        
        document.getElementById('admin-interface').classList.add('hidden');
        document.getElementById('public-interface').classList.remove('hidden');
        
        // Recarregar apenas jogos aprovados
        GAMES_DATABASE = await window.db.fetchApprovedGames();
        renderGames();
        renderFeaturedGame();
        
        showToast("Sessão administrativa finalizada.", "success");
    } catch (error) {
        console.error('Erro ao fazer logout:', error);
    }
}

// ==================== PAINEL ADMIN ====================

async function showAdminPage(pageId) {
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

    // Fechar sidebar no mobile
    if (window.innerWidth < 1024) {
        const sidebar = document.getElementById('adminSidebar');
        const overlay = document.getElementById('adminSidebarOverlay');
        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }

    // Atualizar dados
    if (pageId === 'dashboard') await updateAdminAnalytics();
    if (pageId === 'jogos') await renderAdminGamesList();
    if (pageId === 'alunos') await renderAdminStudentsList();
    if (pageId === 'escolas') await renderAdminSchoolsList();
    if (pageId === 'professores') await renderAdminProfessorsList();
    if (pageId === 'moderacao') await renderAdminModerationList();
    if (pageId === 'arquivos') await renderAdminMediaLibrary();
}

// ==================== ADMIN DASHBOARD ====================

async function updateAdminAnalytics() {
    const approved = GAMES_DATABASE.filter(g => g.status === 'Aprovado').length;
    const pending = GAMES_DATABASE.filter(g => g.status === 'Pendente').length;

    document.getElementById('stat-active-games').innerText = approved;
    document.getElementById('stat-favs').innerText = favorites.length;
    document.getElementById('stat-pending').innerText = pending;

    // Renderizar categorias
    const catContainer = document.getElementById('categoriesAnalytics');
    catContainer.innerHTML = '';

    const categories = ["Aventura", "Quiz", "Música", "Ciências", "Estratégia", "HEROI", "DEFESA", "AÇÃO", "TERROR", "CLÁSSICO", "SOBREVIVÊNCIA", "LUTA", "EXPLORAÇÃO"];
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
    const recentActivities = await window.db.fetchActivityLog(5);
    
    recentActivities.forEach(act => {
        const div = document.createElement('div');
        div.className = "p-3 bg-slate-50 dark:bg-slate-850 rounded-xl flex justify-between items-center text-xs";
        const date = new Date(act.date).toLocaleString('pt-BR');
        div.innerHTML = `
            <div>
                <p class="font-bold text-slate-800 dark:text-white">${act.text}</p>
                <p class="text-[10px] text-slate-400">${act.detail}</p>
            </div>
            <span class="text-[9px] text-slate-400 font-semibold">${date}</span>
        `;
        activityContainer.appendChild(div);
    });
}

// ==================== ADMIN JOGOS ====================

async function renderAdminGamesList() {
    const container = document.getElementById('adminGamesListContainer');
    container.innerHTML = '';

    for (const game of GAMES_DATABASE) {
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
                    <button onclick="toggleApproveGame(${game.id})" class="text-emerald-500 font-bold p-1 text-xs">Aprovar/Rejeitar</button>
                    <button onclick="editAdminGame(${game.id})" class="text-scratch-blue font-bold p-1 text-xs">Editar</button>
                    <button onclick="deleteAdminGame(${game.id})" class="text-red-500 font-bold p-1 text-xs">Remover</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    }
}

// ==================== ADMIN ALUNOS ====================

async function renderAdminStudentsList() {
    const container = document.getElementById('adminStudentsListContainer');
    container.innerHTML = '';

    for (const stud of STUDENTS_DATABASE) {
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
                <span class="font-bold text-slate-600 dark:text-slate-300">${stud.games} jogos</span>
                <button onclick="deleteStudent(${stud.id})" class="text-red-500 font-bold text-xs">Remover</button>
            </div>
        `;
        container.appendChild(card);
    }
}

// ==================== ADMIN ESCOLAS ====================

async function renderAdminSchoolsList() {
    const container = document.getElementById('adminSchoolsListContainer');
    container.innerHTML = '';

    for (const sch of SCHOOLS_DATABASE) {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between h-40";
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h5 class="font-bold text-sm text-slate-800 dark:text-white">${sch.name}</h5>
                    <p class="text-[10px] text-slate-400"><i class="fa-solid fa-location-dot"></i> ${sch.city} &bull; Dir: ${sch.director}</p>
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
    }
}

// ==================== ADMIN PROFESSORES ====================

async function renderAdminProfessorsList() {
    const container = document.getElementById('adminProfessorsListContainer');
    container.innerHTML = '';

    for (const prof of PROFESSORS_DATABASE) {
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
    }
}

// ==================== ADMIN MODERAÇÃO ====================

async function renderAdminModerationList() {
    const container = document.getElementById('moderationList');
    container.innerHTML = '';

    const pending = GAMES_DATABASE.filter(g => g.status === 'Pendente');
    if (pending.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12 text-slate-400 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
                <i class="fa-solid fa-circle-check text-4xl mb-3 text-emerald-500 block"></i>
                <p class="text-sm">Parabéns! Todos os lançamentos foram revisados.</p>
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
                <button onclick="approveAdminGame(${game.id})" class="flex-1 sm:flex-none bg-emerald-500 text-white text-[10px] font-bold px-3 py-2 rounded-lg">Aprovar</button>
                <button onclick="deleteAdminGame(${game.id})" class="flex-1 sm:flex-none bg-red-500 text-white text-[10px] font-bold px-3 py-2 rounded-lg">Rejeitar</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// ==================== ADMIN MEDIA ====================

async function renderAdminMediaLibrary() {
    const container = document.getElementById('adminMediaLibrary');
    container.innerHTML = '';

    for (const asset of ASSETS_DATABASE) {
        const item = document.createElement('div');
        item.className = "bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-2";
        item.innerHTML = `
            <img src="${asset.url}" class="w-full h-24 object-cover rounded-xl">
            <p class="text-[10px] font-bold truncate">${asset.name}</p>
        `;
        container.appendChild(item);
    }
}

// ==================== ADMIN CRUD OPERAÇÕES ====================

async function deleteStudent(id) {
    if (confirm('Tem certeza que deseja remover este aluno?')) {
        const success = await window.db.deleteStudent(id);
        if (success) {
            STUDENTS_DATABASE = STUDENTS_DATABASE.filter(s => s.id !== id);
            await renderAdminStudentsList();
            showToast("Aluno removido.", "success");
        }
    }
}

async function deleteSchool(id) {
    if (confirm('Tem certeza que deseja remover esta escola?')) {
        const success = await window.db.deleteSchool(id);
        if (success) {
            SCHOOLS_DATABASE = SCHOOLS_DATABASE.filter(s => s.id !== id);
            await renderAdminSchoolsList();
            showToast("Escola removida.", "success");
        }
    }
}

async function deleteProfessor(id) {
    if (confirm('Tem certeza que deseja remover este professor?')) {
        const success = await window.db.deleteProfessor(id);
        if (success) {
            PROFESSORS_DATABASE = PROFESSORS_DATABASE.filter(p => p.id !== id);
            await renderAdminProfessorsList();
            showToast("Professor removido.", "success");
        }
    }
}

async function toggleFeatureGame(id) {
    const game = await window.db.toggleGameFeature(id);
    if (game) {
        GAMES_DATABASE = await window.db.fetchAllGames();
        await renderAdminGamesList();
        renderFeaturedGame();
        showToast(`${game.name} agora é destaque!`, "success");
    }
}

async function toggleApproveGame(id) {
    const game = await window.db.toggleGameApproval(id);
    if (game) {
        GAMES_DATABASE = await window.db.fetchAllGames();
        await renderAdminGamesList();
        await renderAdminModerationList();
        renderGames();
        renderFeaturedGame();
        showToast(`Status alterado para: ${game.status}`, "success");
    }
}

async function approveAdminGame(id) {
    const game = await window.db.updateGame(id, { status: 'Aprovado' });
    if (game) {
        GAMES_DATABASE = await window.db.fetchAllGames();
        await renderAdminModerationList();
        renderGames();
        showToast(`${game.name} foi aprovado!`, "success");
    }
}

async function deleteAdminGame(id) {
    if (confirm("⚠️ Confirmar exclusão irreversível deste jogo?")) {
        const success = await window.db.deleteGame(id);
        if (success) {
            GAMES_DATABASE = GAMES_DATABASE.filter(g => g.id !== id);
            await renderAdminGamesList();
            await renderAdminModerationList();
            renderGames();
            renderFeaturedGame();
            showToast("Jogo deletado.", "success");
        }
    }
}

async function openNewGameForm() {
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

async function editAdminGame(id) {
    const game = await window.db.fetchGameById(id);
    if (!game) return;

    document.getElementById('formGameId').value = game.id;
    document.getElementById('formGameName').value = game.name;
    document.getElementById('formGameCategory').value = game.category;
    document.getElementById('formGameAuthor').value = game.author;
    document.getElementById('formGameSchool').value = game.school;
    document.getElementById('formGameClass').value = game.class;
    document.getElementById('formGameDesc').value = game.description;
    document.getElementById('formGameUrl').value = game.image;

    document.getElementById('gameFormTitle').innerText = "Editar Projeto";
    document.getElementById('gameFormModal').classList.remove('hidden');
}

async function handleGameFormSubmit(event) {
    event.preventDefault();
    const id = document.getElementById('formGameId').value;
    const name = document.getElementById('formGameName').value;
    const category = document.getElementById('formGameCategory').value;
    const author = document.getElementById('formGameAuthor').value;
    const school = document.getElementById('formGameSchool').value;
    const cls = document.getElementById('formGameClass').value;
    const desc = document.getElementById('formGameDesc').value;
    const image = document.getElementById('formGameUrl').value || "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&q=80&w=600";

    try {
        if (id) {
            await window.db.updateGame(id, { name, category, author, school, class: cls, description: desc, image });
            showToast("Projeto atualizado.", "success");
        } else {
            await window.db.createGame({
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
                date: new Date().toLocaleDateString('pt-BR'),
                status: "Pendente",
                rating: 5.0,
                image,
                featured: false,
                link: ""
            });
            showToast("Novo projeto criado!", "success");
        }
        
        closeGameFormModal();
        GAMES_DATABASE = await window.db.fetchAllGames();
        await renderAdminGamesList();
        renderGames();
        renderFeaturedGame();
    } catch (error) {
        console.error('Erro ao salvar jogo:', error);
        showToast("Erro ao salvar jogo.", "error");
    }
}

// ==================== FUNÇÕES AUXILIARES ====================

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

function openGame(gameId) {
    const game = GAMES_DATABASE.find(g => g.id === gameId);
    if (game && game.link) {
        window.open(game.link, '_blank');
    } else {
        showToast("Link do jogo não disponível.", "error");
    }
}

function setupScrollAnimations() {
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

// ==================== ADMIN GENÉRICO ====================

function handleGlobalSearch() {
    const query = document.getElementById('adminGlobalSearch').value.toLowerCase();
    if (!query) return;
    showToast(`Pesquisando por: "${query}"...`, "success");
}

function changeAccessRole() {
    const role = document.getElementById('userAccessRole').value;
    showToast(`Nível de acesso: ${role}`, "success");
}

function testResolution(mode) {
    const workspace = document.getElementById('adminWorkspace');
    if (mode === 'Mobile') {
        workspace.style.maxWidth = '375px';
        workspace.style.margin = '0 auto';
    } else if (mode === 'Tablet') {
        workspace.style.maxWidth = '768px';
        workspace.style.margin = '0 auto';
    } else {
        workspace.style.maxWidth = '100%';
        workspace.style.margin = '0';
    }
    showToast(`Modo: ${mode}`, "success");
}

function handleSaveSettings(event) {
    event.preventDefault();
    showToast("Configurações salvas!", "success");
}

function exportData(type) {
    showToast(`Exportando ${type}...`, "success");
}

function handleFileDrop(event) {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        showToast(`Upload de "${files[0].name}" concluído.`, "success");
    }
}
