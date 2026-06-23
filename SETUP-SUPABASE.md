# 📋 GUIA DE CRIAÇÃO DE TABELAS NO SUPABASE

## Acesso ao Painel Supabase

1. Acesse: https://supabase.com/dashboard
2. Login com suas credenciais
3. Selecione o projeto: **rtcfpyrlkoolrnndpgdd**
4. Vá para **SQL Editor** ou **Table Editor**

---

## TABELAS A CRIAR

### 1️⃣ TABELA: `games` (Jogos)

**Descrição**: Armazena todos os jogos cadastrados na plataforma

```sql
CREATE TABLE games (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    author VARCHAR(150) NOT NULL,
    class VARCHAR(50) NOT NULL,
    school VARCHAR(150) NOT NULL,
    views INT DEFAULT 0,
    likes INT DEFAULT 0,
    favorites INT DEFAULT 0,
    plays INT DEFAULT 1500,
    date VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'Pendente' CHECK (status IN ('Aprovado', 'Pendente')),
    rating DECIMAL(3,1) DEFAULT 5.0,
    image TEXT,
    featured BOOLEAN DEFAULT FALSE,
    tags TEXT[] DEFAULT '{}',
    link TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX idx_games_status ON games(status);
CREATE INDEX idx_games_featured ON games(featured);
CREATE INDEX idx_games_category ON games(category);
```

---

### 2️⃣ TABELA: `students` (Alunos)

**Descrição**: Cadastro de alunos vinculados às escolas

```sql
CREATE TABLE students (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(200) NOT NULL,
    class VARCHAR(50) NOT NULL,
    school VARCHAR(150) NOT NULL,
    games INT DEFAULT 0,
    role VARCHAR(50) DEFAULT 'Aluno' CHECK (role IN ('Aluno', 'Administrador')),
    status VARCHAR(20) DEFAULT 'Ativo' CHECK (status IN ('Ativo', 'Inativo')),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_students_school ON students(school);
CREATE INDEX idx_students_status ON students(status);
```

---

### 3️⃣ TABELA: `schools` (Escolas)

**Descrição**: Escolas credenciadas na plataforma

```sql
CREATE TABLE schools (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(200) NOT NULL UNIQUE,
    city VARCHAR(100) NOT NULL,
    director VARCHAR(200) NOT NULL,
    students INT DEFAULT 0,
    projects INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_schools_city ON schools(city);
```

---

### 4️⃣ TABELA: `professors` (Professores)

**Descrição**: Professores orientadores de projetos

```sql
CREATE TABLE professors (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(200) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    school VARCHAR(150) NOT NULL,
    role VARCHAR(50) DEFAULT 'Professor',
    status VARCHAR(20) DEFAULT 'Homologado' CHECK (status IN ('Homologado', 'Pendente')),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_professors_school ON professors(school);
CREATE INDEX idx_professors_status ON professors(status);
```

---

### 5️⃣ TABELA: `activity_logs` (Log de Atividades)

**Descrição**: Histórico de todas as ações realizadas no painel admin

```sql
CREATE TABLE activity_logs (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    text VARCHAR(255) NOT NULL,
    detail TEXT,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    date TIMESTAMP DEFAULT NOW(),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_activity_logs_date ON activity_logs(date DESC);
CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
```

---

### 6️⃣ TABELA: `favorites` (Favoritos por Usuário)

**Descrição**: Armazena favoritos de usuários autenticados

```sql
CREATE TABLE favorites (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    game_id BIGINT REFERENCES games(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, game_id)
);

CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_game_id ON favorites(game_id);
```

---

## CONFIGURAR AUTENTICAÇÃO (SUPABASE AUTH)

### Criar usuário admin:

1. No painel Supabase, vá para **Authentication** → **Users**
2. Clique em **Add User**
3. Preencha:
   - Email: `admin@fetec.com.br`
   - Password: `[Escolha uma senha segura]` ⚠️ **NÃO USE 123456!**
4. Clique em **Create User**

---

## HABILITAR ROW LEVEL SECURITY (Segurança)

### Políticas recomendadas:

```sql
-- Games: Todos podem ler apenas aprovados
ALTER TABLE games ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Games públicos para leitura"
  ON games FOR SELECT
  USING (status = 'Aprovado');

CREATE POLICY "Admins veem todos os games"
  ON games FOR SELECT
  USING (auth.jwt() ->> 'role' = 'authenticated');

-- Activity logs: Apenas para leitura de admins
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins veem atividades"
  ON activity_logs FOR SELECT
  USING (auth.jwt() ->> 'role' = 'authenticated');

CREATE POLICY "Apenas sistema registra atividades"
  ON activity_logs FOR INSERT
  WITH CHECK (true);
```

---

## DADOS INICIAIS (Importar)

Após criar as tabelas, você pode inserir os dados iniciais dos 12 jogos:

1. Vá para **SQL Editor** no Supabase
2. Copie e cole o script em `inserts-iniciais.sql` (veja abaixo)
3. Execute

**inserts-iniciais.sql:**

```sql
INSERT INTO games (name, category, description, author, class, school, views, likes, favorites, plays, date, status, rating, image, featured, tags, link) VALUES
('Pokemon Infinite Fusion', 'AVENTURA', 'Explore planetas desconhecidos e colete recursos espaciais.', 'Ana Clara', '9º Ano A', 'Escola Estelar', 1200, 85, 30, 1500, '12/06/2026', 'Aprovado', 4.8, 'https://tavernf.github.io/scratchFetec/Pokemon.png', false, ARRAY['FUSÃO', 'POKEMON'], 'https://scratch.mit.edu/projects/1070193438/fullscreen/'),
('Batman Joker''s Maze', 'HEROI', 'Teste seus conhecimentos sobre tecnologia e a FETEC.', 'Bruno Silva', '8º Ano B', 'Colégio Tech', 950, 60, 25, 1100, '11/06/2026', 'Aprovado', 4.5, 'https://tavernf.github.io/scratchFetec/Batman.png', false, ARRAY['HEROI', 'DC'], 'https://scratch.mit.edu/projects/1066982033/fullscreen/'),
('Gênio Quiz', 'QUIZ', 'Faça experimentos químicos virtuais e veja as reações.', 'Carla Souza', '7º Ano C', 'Inst. Científico', 1500, 120, 45, 2000, '10/06/2026', 'Aprovado', 4.9, 'https://tavernf.github.io/scratchFetec/Genio%20quiz.png', true, ARRAY['CONHECIMENTO', 'DESAFIO'], 'https://scratch.mit.edu/projects/1070681588/fullscreen/'),
-- [Continuar com os outros 9 jogos...]
```

---

## ✅ CHECKLIST DE CONFIGURAÇÃO

- [ ] Criar todas as 6 tabelas
- [ ] Inserir dados iniciais dos 12 jogos
- [ ] Criar usuário admin (email + senha segura)
- [ ] Habilitar RLS (Row Level Security) nas tabelas
- [ ] Testar conexão do site com Supabase
- [ ] Verificar sincronização em tempo real
- [ ] Documentar senhas em local seguro

---

## 🔐 SEGURANÇA IMPORTANTE

⚠️ **NUNCA** exponha a `ANON_KEY` em código público!
- A chave já está exposta no `supabase.js` (é a chave pública - ok)
- Mas senhas de usuários devem ser **muito fortes** (mínimo 12 caracteres)
- Use um gerenciador de senhas para armazenar credenciais

---

## TESTAR CONEXÃO

No console do navegador (F12):

```javascript
// Se ver ✅ Conexão com Supabase estabelecida com sucesso!
// Significa que tudo está funcionando!
```

---

## 📞 PRÓXIMAS ETAPAS

1. Criar as tabelas seguindo o SQL acima
2. Inserir dados iniciais
3. Recarregar o site (Ctrl+Shift+R)
4. Fazer login com email/senha do usuário admin criado
5. Testar funcionalidades de sincronização em tempo real
