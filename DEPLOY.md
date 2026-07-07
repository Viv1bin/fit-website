# Mettre le site en ligne + activer l'interface d'administration

Ce guide explique comment publier le site **gratuitement** sur Netlify et activer
le **CMS** (interface pour ajouter actualités, PDF, projets, pages) accessible sur
`https://votre-site.netlify.app/admin`.

> À faire **une seule fois**. Ensuite, tout se gère depuis `/admin` sans code.

---

## Vue d'ensemble

```
GitHub (le code + le contenu)  ⇄  Netlify (héberge le site + gère les connexions)
                                         ▲
                          Vous éditez sur /admin  →  Decap enregistre dans GitHub
                                         ▼
                              Netlify reconstruit le site (~1 min)
```

Important : le **dépôt GitHub doit avoir pour racine le contenu du dossier `website/`**
(c.-à-d. `index.html`, `admin/`, `content/`, `assets/`… directement à la racine).

---

## Étape 1 — Créer le dépôt GitHub

Dans un terminal, à l'intérieur du dossier `website` :

```bash
cd "website"
git init
git add .
git commit -m "Site F.I.T + CMS"
```

Puis créez un dépôt vide sur GitHub (https://github.com/new), par ex. `fit-website`,
**sans** README, et reliez-le :

```bash
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/fit-website.git
git push -u origin main
```

> Astuce : avec l'outil `gh` → `gh repo create fit-website --private --source=. --push`

---

## Étape 2 — Connecter Netlify

1. Allez sur https://app.netlify.com → **Add new site → Import an existing project**.
2. Choisissez **GitHub**, autorisez, sélectionnez le dépôt `fit-website`.
3. Réglages de build :
   - **Build command** : *(laisser vide)*
   - **Publish directory** : `.` *(le point — la racine, car le site est déjà statique)*
4. **Deploy site**. Le site est en ligne sur une adresse type `https://random-name.netlify.app`.
   (Vous pourrez renommer l'adresse dans *Site configuration → Change site name*.)

---

## Étape 3 — Activer la connexion (Netlify Identity + Git Gateway)

1. Dans Netlify : **Site configuration → Identity → Enable Identity**.
2. **Identity → Registration** : mettez **Invite only** (personne ne peut s'inscrire seul).
3. **Identity → Services → Git Gateway → Enable Git Gateway**.
   (C'est ce qui permet au CMS d'écrire dans GitHub à votre place.)

---

## Étape 4 — Vous inviter comme éditeur

1. **Identity → Invite users** → entrez votre email → **Send**.
2. Vous recevez un email d'invitation → cliquez le lien → définissez votre mot de passe.
   (Le lien ouvre la page d'accueil du site puis vous redirige vers l'admin.)

---

## Étape 5 — Utiliser le CMS 🎉

Allez sur `https://votre-site.netlify.app/admin`, connectez-vous, et vous avez :

- **Actualités** — ajouter / modifier / supprimer une news (ZH + EN, image, texte).
- **Téléchargements** — ajouter un PDF (glisser-déposer le fichier) + nom + taille.
- **Projets** — ajouter une image à la galerie, choisir la série T / M / S.
- **Pages personnalisées (HTML)** — créer une page libre en collant du HTML ;
  elle sera visible sur `…/page.html?slug=IDENTIFIANT`.

Chaque modification → bouton **Publish** → le site se met à jour tout seul en ~1 minute.

---

## Aperçu en local (avant mise en ligne)

Le contenu est chargé via `fetch()`, qui **ne fonctionne pas** en double-cliquant le
fichier (`file://`). Pour prévisualiser en local, lancez un petit serveur :

```bash
cd "website"
python3 -m http.server 8080
# puis ouvrez http://localhost:8080
```

(En ligne sur Netlify, tout fonctionne nativement.)

---

## Où vit le contenu ?

| Type | Fichier édité par le CMS |
|------|--------------------------|
| Actualités | `content/news.json` |
| Téléchargements | `content/downloads.json` |
| Projets | `content/projects.json` |
| Pages HTML | `content/pages/<slug>.json` |
| Images / PDF importés | `assets/uploads/` |

---

## Déjà prévu pour la suite (Phase 2)

- Édition par **formulaires** des textes des pages Accueil / À propos / Contact.
- Gestion des **fiches Produits** détaillées depuis le CMS.
- Rôles multi-utilisateurs (plusieurs éditeurs) + workflow de validation (brouillon → publié)
  via l'option *Editorial Workflow* de Decap.

Dites-moi quand vous voulez la Phase 2.
