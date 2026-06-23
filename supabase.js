/**
 * CONFIGURAÇÃO DO SUPABASE
 * Arquivo centralizado para inicializar o cliente Supabase
 * Credenciais expostas propositalmente (é uma chave pública de cliente - anon key)
 */

// Importar Supabase JS
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.0/+esm';

// Credenciais do Projeto FETEC Scratch
const SUPABASE_URL = 'https://rtcfpyrlkoolrnndpgdd.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ0Y2ZweXJsa29vbHJubmRwZ2RkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3MzUxNTAsImV4cCI6MjA5NzMxMTE1MH0.ZAELJqHN5i1DOgMtu_t5YNxQXp1hahj6OJ7RtlNnOh8';

// Inicializar cliente Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * CONFIGURAÇÃO DE REALTIME (Sincronização em tempo real)
 * Habilitar subscriptions para sincronizar dados entre abas/usuários
 */
export const realtimeConfig = {
  listen: (channel, callback) => {
    return supabase
      .channel(channel)
      .on('postgres_changes', { event: '*', schema: 'public' }, callback)
      .subscribe();
  },
  unsubscribe: (subscription) => {
    if (subscription) supabase.removeChannel(subscription);
  }
};

/**
 * VERIFICAR CONEXÃO COM SUPABASE
 */
export async function checkSupabaseConnection() {
  try {
    const { data, error } = await supabase.from('games').select('count()', { count: 'exact', head: true });
    if (error) throw error;
    console.log('✅CONEXÃO COM SUPABASE ESTABELECIDA COM SUCESSO!');
    return true;
  } catch (error) {
    console.error('❌ERRO AO CONECTAR AO SUPABASE', error.message);
    return false;
  }
}

/**
 * OBTER SESSION DO USUÁRIO ADMINISTRATIVO
 */
export async function getAdminSession() {
  const { data, error } = await supabase.auth.getSession();
  return data.session;
}

/**
 * FAZER LOGIN COM EMAIL/SENHA (Supabase Auth)
 * Mais seguro que credenciais hardcoded
 */
export async function loginAdmin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) {
    console.error('❌ERRO DE LOGIN', error.message);
    return { success: false, error: error.message };
  }
  
  return { success: true, user: data.user, session: data.session };
}

/**
 * FAZER LOGOUT
 */
export async function logoutAdmin() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('❌ERRO AO FAZER LOGOUT', error.message);
    return false;
  }
  return true;
}

/**
 * OBTER USUÁRIO ATUAL
 */
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  return user;
}

/**
 * MONITORAR MUDANÇAS DE AUTENTICAÇÃO
 */
export function onAuthStateChange(callback) {
  return supabase.auth.onAuthStateChange(callback);
}
