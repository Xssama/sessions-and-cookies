# Sessions et Cookies en PHP — Présentation interactive

Présentation web interactive en français, pensée pour des débutants en PHP, expliquant les **Sessions et Cookies en PHP**. Réalisée en **HTML5**, **CSS3** et **JavaScript Vanilla**, sans framework, sans étape de compilation et sans backend.

## Structure du projet

```text
.
├── index.html   # Présentation monopage (10 diapositives)
├── style.css    # Thème sombre vert émeraude, animations progressives et responsive
├── script.js    # Révélation progressive, navigation clavier/tactile et notes
└── README.md    # Guide d'utilisation et de déploiement
```

## Diapositives (10 au total)

1. **Couverture** — Sessions et Cookies : comment PHP mémorise les utilisateurs entre les requêtes
2. **Le problème** — HTTP est sans état
3. **Découvrons les Cookies** — Stockage navigateur, trajet et `setcookie()`
4. **Découvrons les Sessions** — Stockage serveur, `PHPSESSID` et données de session
5. **Quelle est la différence ?** — Comparaison Cookies vs Sessions
6. **Utiliser les Sessions en PHP** — `session_start()` et `$_SESSION`
7. **Utiliser les Cookies en PHP** — `setcookie()`, `$_COOKIE` et illustration Avant / Après
8. **Cas concrets** — Connexion utilisateur et panier d'achat
9. **Les bonnes pratiques de sécurité** — `HttpOnly`, `Secure`, `SameSite`, `session_regenerate_id(true)` et `password_hash()`
10. **Récapitulatif / Merci** — Trois idées clés et questions

---

## Lancer la présentation localement

### Option 1 — Ouvrir directement
Double-cliquez sur `index.html` pour l'ouvrir dans votre navigateur (Chrome, Edge, Firefox, Safari).

### Option 2 — Serveur local (facultatif)
Avec Node.js ou l'extension **Live Server** de VS Code : clic droit sur `index.html` → **Open with Live Server**.

---

## Navigation et révélation progressive

Chaque diapositive affiche d'abord son **titre** puis révèle son contenu **élément par élément**, sous le contrôle du présentateur.
Les éléments apparaissent avec un léger fondu et mouvement vers le haut ; les schémas et groupes associés sont subtilement décalés. Les animations sont désactivées si l'option système de réduction des animations est activée.

| Action | Commande |
| --- | --- |
| Révéler l'élément suivant / diapositive suivante | Bouton **Diapositive suivante**, touche `→`, `Espace`, ou **balayage vers la gauche** sur mobile |
| Masquer le dernier élément / diapositive précédente | Bouton **Diapositive précédente**, touche `←`, `Shift + Espace`, ou **balayage vers la droite** sur mobile |
| Aller à la première diapositive | Touche `Début` (`Home`) |
| Aller à la dernière diapositive | Touche `Fin` (`End`) |
| Aller directement à une diapositive | Cliquer sur un point indicateur en bas |
| Mode plein écran | Icône plein écran (en haut à droite) ou touche `F` |

---

## Utiliser les notes du présentateur

Les notes restent masquées par défaut pendant la projection.

- Cliquez sur **Notes du présentateur** (en haut à droite), **ou**
- Appuyez sur **`N`** pour afficher ou masquer le panneau.
- Appuyez sur **`Échap`** (`Esc`) ou cliquez sur `×` pour le fermer.

---

## Mettre en ligne sur GitHub

```bash
git init
git add index.html style.css script.js README.md
git commit -m "Présentation interactive PHP Sessions et Cookies en français"
git branch -M main
git remote add origin https://github.com/VOTRE_UTILISATEUR/php-sessions-cookies.git
git push -u origin main
```

---

## Déployer sur Vercel

1. Connectez-vous sur [Vercel](https://vercel.com) avec votre compte GitHub.
2. Cliquez sur **Add New… → Project**.
3. Importez votre dépôt GitHub.
4. Laissez les paramètres par défaut (**Framework Preset** : `Other`, **Build Command** vide, **Output Directory** vide).
5. Cliquez sur **Deploy**.
