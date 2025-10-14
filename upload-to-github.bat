@echo off
REM ================================================
REM Script d'Upload NEWS AERO vers GitHub
REM ================================================

echo.
echo ========================================
echo   NEWS AERO - Upload vers GitHub
echo ========================================
echo.

REM Vérifier si Git est installé
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERREUR] Git n'est pas installe ou n'est pas dans le PATH
    echo.
    echo Veuillez:
    echo 1. Fermer ce terminal
    echo 2. Ouvrir un NOUVEAU PowerShell
    echo 3. Relancer ce script
    echo.
    pause
    exit /b 1
)

echo [OK] Git est installe : 
git --version
echo.

REM Demander le nom d'utilisateur GitHub
set /p GITHUB_USERNAME="Entrez votre nom d'utilisateur GitHub: "
if "%GITHUB_USERNAME%"=="" (
    echo [ERREUR] Le nom d'utilisateur est requis !
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Configuration Git
echo ========================================
echo.

REM Configurer Git
set /p GIT_NAME="Entrez votre nom complet (ex: Jean Kouassi): "
set /p GIT_EMAIL="Entrez votre email GitHub: "

git config --global user.name "%GIT_NAME%"
git config --global user.email "%GIT_EMAIL%"

echo [OK] Configuration Git terminee
echo.

REM Initialiser le repo si nécessaire
if not exist ".git" (
    echo ========================================
    echo   Initialisation du Repository Git
    echo ========================================
    echo.
    
    git init
    echo [OK] Repository Git initialise
    echo.
)

REM Ajouter tous les fichiers
echo ========================================
echo   Ajout des fichiers
echo ========================================
echo.

git add .
echo [OK] Tous les fichiers ont ete ajoutes
echo.

REM Créer le commit
echo ========================================
echo   Creation du commit
echo ========================================
echo.

git commit -m "🎉 Initial commit: NEWS AERO v1.0.0 - Application mobile d'actualites aeronautiques en Afrique"
echo [OK] Commit cree avec succes
echo.

REM Renommer la branche en main
git branch -M main
echo [OK] Branche renommee en 'main'
echo.

REM Ajouter le remote
echo ========================================
echo   Configuration du remote GitHub
echo ========================================
echo.

git remote remove origin >nul 2>&1
git remote add origin https://github.com/%GITHUB_USERNAME%/news-aero.git
echo [OK] Remote GitHub configure : https://github.com/%GITHUB_USERNAME%/news-aero
echo.

REM Instructions finales
echo ========================================
echo   IMPORTANT - Prochaines Etapes
echo ========================================
echo.
echo 1. Allez sur GitHub.com et connectez-vous
echo.
echo 2. Creez un nouveau repository :
echo    - Cliquez sur le bouton vert "New"
echo    - Nom : news-aero
echo    - Public
echo    - NE PAS cocher "Add a README"
echo    - Cliquez "Create repository"
echo.
echo 3. Revenez ici et appuyez sur une touche pour pusher
echo.
pause

REM Pusher vers GitHub
echo ========================================
echo   Push vers GitHub
echo ========================================
echo.
echo Pushing vers https://github.com/%GITHUB_USERNAME%/news-aero.git
echo.
echo Si GitHub demande un login :
echo   - Username : %GITHUB_USERNAME%
echo   - Password : Utilisez un Personal Access Token (PAS votre mot de passe)
echo.
echo Comment obtenir un token :
echo   GitHub.com - Settings - Developer settings - Personal access tokens
echo.

git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   SUCCES !
    echo ========================================
    echo.
    echo Votre projet est maintenant sur GitHub !
    echo.
    echo URL du repository :
    echo https://github.com/%GITHUB_USERNAME%/news-aero
    echo.
    echo Prochaines etapes :
    echo   1. Visitez le lien ci-dessus
    echo   2. Ajoutez une description au repo
    echo   3. Ajoutez des topics (tags)
    echo   4. Activez GitHub Actions
    echo   5. Partagez sur les reseaux !
    echo.
) else (
    echo.
    echo ========================================
    echo   ERREUR lors du push
    echo ========================================
    echo.
    echo Solutions possibles :
    echo.
    echo 1. Verifiez que le repo existe sur GitHub
    echo    URL : https://github.com/%GITHUB_USERNAME%/news-aero
    echo.
    echo 2. Utilisez un Personal Access Token au lieu du mot de passe
    echo    GitHub.com - Settings - Developer settings - Tokens
    echo.
    echo 3. Ou installez GitHub CLI :
    echo    winget install GitHub.cli
    echo    gh auth login
    echo    gh repo create news-aero --public --source=. --push
    echo.
)

echo.
pause

