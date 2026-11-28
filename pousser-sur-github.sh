#!/usr/bin/env bash
# A lancer UNE FOIS depuis ce dossier, dans le Terminal de ton Mac (tes identifiants GitHub y sont deja).
# Cree le depot git local, fait le premier commit et pousse sur le depot prive deja cree.
set -e
cd "$(dirname "$0")"
git init -b main
git add .
git commit -m "Demo webinaire : chaine US vers PR vers CI/Allure"
git remote add origin https://github.com/Zotomatise/webinaire-demo-agentique.git
git push -u origin main
