/**
 * OPERAÇÕES DE BANCO DE DADOS COM SUPABASE
 * Centraliza todas as queries para as tabelas
 */

import { supabase, realtimeConfig } from './supabase.js';

// ==================== OPERAÇÕES COM JOGOS ====================

/**
 * Obter todos os jogos (público - apenas aprovados)
 */
export async function fetchApprovedGames() {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('status', 'Aprovado')
    .order('featured', { ascending: false })
    .order('date', { ascending: false });
  
  if (error) {
    console.error('Erro ao buscar jogos:', error);
    return [];
  }
  return data || [];
}

/**
 * Obter todos os jogos (admin - incluindo pendentes)
 */
export async function fetchAllGames() {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .order('date', { ascending: false });
  
  if (error) {
    console.error('Erro ao buscar jogos:', error);
    return [];
  }
  return data || [];
}

/**
 * Obter jogo por ID
 */
export async function fetchGameById(gameId) {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('id', gameId)
    .single();
  
  if (error) {
    console.error('Erro ao buscar jogo:', error);
    return null;
  }
  return data;
}

/**
 * Criar novo jogo
 */
export async function createGame(gameData) {
  const { data, error } = await supabase
    .from('games')
    .insert([gameData])
    .select();
  
  if (error) {
    console.error('Erro ao criar jogo:', error);
    return null;
  }
  return data[0];
}

/**
 * Atualizar jogo
 */
export async function updateGame(gameId, gameData) {
  const { data, error } = await supabase
    .from('games')
    .update(gameData)
    .eq('id', gameId)
    .select();
  
  if (error) {
    console.error('Erro ao atualizar jogo:', error);
    return null;
  }
  return data[0];
}

/**
 * Deletar jogo
 */
export async function deleteGame(gameId) {
  const { error } = await supabase
    .from('games')
    .delete()
    .eq('id', gameId);
  
  if (error) {
    console.error('Erro ao deletar jogo:', error);
    return false;
  }
  return true;
}

/**
 * Alternar destaque de um jogo (apenas um pode ser destaque)
 */
export async function toggleGameFeature(gameId) {
  // Primeiro, desativar todos os destaques
  await supabase
    .from('games')
    .update({ featured: false })
    .eq('featured', true);
  
  // Depois, ativar o jogo selecionado
  const { data, error } = await supabase
    .from('games')
    .update({ featured: true })
    .eq('id', gameId)
    .select();
  
  if (error) {
    console.error('Erro ao alternar destaque:', error);
    return null;
  }
  return data[0];
}

/**
 * Alternar status de aprovação
 */
export async function toggleGameApproval(gameId) {
  const game = await fetchGameById(gameId);
  if (!game) return null;
  
  const newStatus = game.status === 'Aprovado' ? 'Pendente' : 'Aprovado';
  return updateGame(gameId, { status: newStatus });
}

// ==================== OPERAÇÕES COM ALUNOS ====================

export async function fetchAllStudents() {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .order('name', { ascending: true });
  
  if (error) {
    console.error('Erro ao buscar alunos:', error);
    return [];
  }
  return data || [];
}

export async function createStudent(studentData) {
  const { data, error } = await supabase
    .from('students')
    .insert([studentData])
    .select();
  
  if (error) {
    console.error('Erro ao criar aluno:', error);
    return null;
  }
  return data[0];
}

export async function deleteStudent(studentId) {
  const { error } = await supabase
    .from('students')
    .delete()
    .eq('id', studentId);
  
  if (error) {
    console.error('Erro ao deletar aluno:', error);
    return false;
  }
  return true;
}

// ==================== OPERAÇÕES COM ESCOLAS ====================

export async function fetchAllSchools() {
  const { data, error } = await supabase
    .from('schools')
    .select('*')
    .order('name', { ascending: true });
  
  if (error) {
    console.error('Erro ao buscar escolas:', error);
    return [];
  }
  return data || [];
}

export async function createSchool(schoolData) {
  const { data, error } = await supabase
    .from('schools')
    .insert([schoolData])
    .select();
  
  if (error) {
    console.error('Erro ao criar escola:', error);
    return null;
  }
  return data[0];
}

export async function deleteSchool(schoolId) {
  const { error } = await supabase
    .from('schools')
    .delete()
    .eq('id', schoolId);
  
  if (error) {
    console.error('Erro ao deletar escola:', error);
    return false;
  }
  return true;
}

// ==================== OPERAÇÕES COM PROFESSORES ====================

export async function fetchAllProfessors() {
  const { data, error } = await supabase
    .from('professors')
    .select('*')
    .order('name', { ascending: true });
  
  if (error) {
    console.error('Erro ao buscar professores:', error);
    return [];
  }
  return data || [];
}

export async function createProfessor(professorData) {
  const { data, error } = await supabase
    .from('professors')
    .insert([professorData])
    .select();
  
  if (error) {
    console.error('Erro ao criar professor:', error);
    return null;
  }
  return data[0];
}

export async function deleteProfessor(professorId) {
  const { error } = await supabase
    .from('professors')
    .delete()
    .eq('id', professorId);
  
  if (error) {
    console.error('Erro ao deletar professor:', error);
    return false;
  }
  return true;
}

// ==================== OPERAÇÕES COM ATIVIDADES ====================

export async function fetchActivityLog(limit = 10) {
  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('Erro ao buscar atividades:', error);
    return [];
  }
  return data || [];
}

export async function logActivity(text, detail, userId = null) {
  const { error } = await supabase
    .from('activity_logs')
    .insert([{
      text,
      detail,
      user_id: userId,
      date: new Date().toISOString()
    }]);
  
  if (error) {
    console.error('Erro ao registrar atividade:', error);
    return false;
  }
  return true;
}

// ==================== OPERAÇÕES COM FAVORITOS ====================

/**
 * Favoritos são armazenados localmente por usuário não autenticado
 * ou no banco de dados para usuários autenticados
 */

export async function fetchUserFavorites(userId) {
  const { data, error } = await supabase
    .from('favorites')
    .select('game_id')
    .eq('user_id', userId);
  
  if (error) {
    console.error('Erro ao buscar favoritos:', error);
    return [];
  }
  return data.map(f => f.game_id) || [];
}

export async function addFavorite(userId, gameId) {
  const { error } = await supabase
    .from('favorites')
    .insert([{ user_id: userId, game_id: gameId }]);
  
  if (error && error.code !== '23505') { // Ignora erro de duplicata
    console.error('Erro ao adicionar favorito:', error);
    return false;
  }
  return true;
}

export async function removeFavorite(userId, gameId) {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('game_id', gameId);
  
  if (error) {
    console.error('Erro ao remover favorito:', error);
    return false;
  }
  return true;
}

// ==================== SUBSCRIPTIONS (REALTIME) ====================

/**
 * Subscrever a mudanças em tempo real na tabela de jogos
 * Qualquer cliente conectado receberá atualizações instantaneamente
 */
export function subscribeToGames(callback) {
  return realtimeConfig.listen('games', (payload) => {
    callback(payload);
  });
}

/**
 * Subscrever a mudanças em tempo real na tabela de atividades
 */
export function subscribeToActivities(callback) {
  return realtimeConfig.listen('activity_logs', (payload) => {
    callback(payload);
  });
}

/**
 * Subscrever a mudanças em tempo real na tabela de escolas
 */
export function subscribeToSchools(callback) {
  return realtimeConfig.listen('schools', (payload) => {
    callback(payload);
  });
}

/**
 * Subscrever a mudanças em tempo real na tabela de alunos
 */
export function subscribeToStudents(callback) {
  return realtimeConfig.listen('students', (payload) => {
    callback(payload);
  });
}

/**
 * Subscrever a mudanças em tempo real na tabela de professores
 */
export function subscribeToProfessors(callback) {
  return realtimeConfig.listen('professors', (payload) => {
    callback(payload);
  });
}
