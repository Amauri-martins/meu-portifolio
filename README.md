# Meu Portifólio

Este repositório contém os arquivos do meu portfólio (site estático): `index.html`, `index.css`, `index.js`.

## O que adicionei
- `.gitignore` para evitar arquivos desnecessários no repositório
- Instruções rápidas para inicializar o repositório e enviar ao GitHub

## Pré-requisitos
- Conta no GitHub
- Git instalado localmente (Windows)
  - Baixe em: https://git-scm.com/download/win
  - Após instalar, reabra o PowerShell/VS Code

## Instruções (Windows - PowerShell)
1. Abra o PowerShell na pasta do projeto (ex: `C:\Users\amaur\OneDrive\Desktop\Meu portifolio\Meu Portifolio`).
2. Inicialize o repositório, comite e envie para o GitHub:

```powershell
git init
git add .
git commit -m "Initial commit - Meu Portifolio"
git branch -M main
git remote add origin https://github.com/amauri/meu-portifolio.git
git push -u origin main
```

> Se preferir usar SSH (recomendado se configurado):

```powershell
git remote add origin git@github.com:amauri/meu-portifolio.git
git push -u origin main
```

## Criar repositório no GitHub
- Opção A (web): Acesse https://github.com → New repository → escolha nome (ex: `meu-portifolio`) → Create repository → copie a URL e use os comandos acima.
- Opção B (CLI, se você tiver `gh`):

```powershell
gh repo create amauri/meu-portifolio --public --source=. --remote=origin --push
```

## Observações
- O arquivo `.gitignore` já está adicionado neste projeto.
- Se o Git não estiver instalado, instale antes de rodar os comandos acima.
- Se precisar, eu posso:
  - trocar `SEU_USUARIO` e `SEU_REPOSITORIO` pelos valores reais
  - configurar branch/remote por você (se fornecer token/SSH ou confirmar que instalou o Git)

Boa sorte — quer que eu atualize o README com o nome do repositório e usuário agora?