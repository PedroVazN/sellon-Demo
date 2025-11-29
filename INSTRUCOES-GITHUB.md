# 📤 Como Subir a Demo para o GitHub

## Repositório de Destino
🔗 https://github.com/PedroVazN/sellon-Demo

---

## 🚀 Passo a Passo

### 1️⃣ Abra o Terminal/PowerShell nesta pasta (demo)

```bash
cd C:\Users\edvar\OneDrive\Documentos\sellon\demo
```

### 2️⃣ Inicialize o repositório Git

```bash
git init
```

### 3️⃣ Adicione todos os arquivos

```bash
git add .
```

### 4️⃣ Faça o primeiro commit

```bash
git commit -m "Initial commit - Sell.On Demo"
```

### 5️⃣ Adicione o repositório remoto

```bash
git remote add origin https://github.com/PedroVazN/sellon-Demo.git
```

### 6️⃣ Renomeie a branch para main

```bash
git branch -M main
```

### 7️⃣ Faça o push para o GitHub

```bash
git push -u origin main
```

---

## ⚡ Ou execute tudo de uma vez:

```bash
cd C:\Users\edvar\OneDrive\Documentos\sellon\demo
git init
git add .
git commit -m "Initial commit - Sell.On Demo"
git remote add origin https://github.com/PedroVazN/sellon-Demo.git
git branch -M main
git push -u origin main
```

---

## 📋 Arquivos que serão enviados:

✅ **Frontend** (pasta `frontend/`)
- Código React TypeScript
- Mock data completo
- Configurações

✅ **Backend Demo** (pasta `backend/`)
- Servidor demo simplificado
- package.json

✅ **Scripts de Execução**
- `RODAR-DEMO-SEM-BACKEND.bat`
- `INICIAR-DEMO.bat`
- `start-frontend.bat`
- `start-backend.bat`

✅ **Documentação**
- `README.md`
- `README-SEM-BACKEND.md`
- `INSTRUCOES-RAPIDAS.md`
- `COMO-RODAR-SEM-BACKEND.txt`

✅ **Configurações**
- `.gitignore`
- `tsconfig.json`

---

## ⚠️ IMPORTANTE

### Se pedir autenticação do GitHub:

1. **Username**: Seu usuário do GitHub (PedroVazN)
2. **Password**: Use um **Personal Access Token** ao invés da senha

#### Como criar um Token:
1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token (classic)"
3. Selecione o escopo `repo`
4. Copie o token gerado
5. Use no lugar da senha quando o git pedir

---

## ✅ Após o Upload

O repositório estará disponível em:
🔗 **https://github.com/PedroVazN/sellon-Demo**

Os usuários poderão:
- Clonar o repositório
- Ver o código
- Rodar a demo localmente

---

## 📝 Nota

O arquivo `.gitignore` já está configurado para **NÃO** enviar:
- ❌ `node_modules/`
- ❌ `build/`
- ❌ `.env`
- ❌ Arquivos temporários

Os usuários precisarão rodar `npm install` após clonar.

