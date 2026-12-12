# Player’s Hub — répétition de soutenance

## Avant de commencer

Sur le PC de présentation, vérifier `node -v` et utiliser de préférence Node.js 24. Extraire tout le ZIP dans un dossier, ouvrir ce dossier dans un terminal et lancer `node scripts/demo.mjs`. Garder le terminal ouvert et ouvrir [le parcours](http://127.0.0.1:4180/soutenance). Chaque lien ouvre une page distincte. Revenir au parcours avec l’onglet initial.

En développement, `npm run check` exécute lint, tests et build. Après une modification du code, reconstruire la version de secours. Une copie du dossier dist reste indépendante du code modifié ensuite.

Garder le même navigateur, le même nom d’hôte et le même port. Si 4180 est occupé, utiliser `node scripts/demo.mjs 4181` et ouvrir l’adresse indiquée. Le stockage sera distinct. En mode démo, si l’effectif est vide, choisir « Essayer une équipe complète ». Pour repartir d’un exemple sans affecter la sauvegarde existante, utiliser une fenêtre privée et la garder ouverte pendant la démonstration.

## Proposition de déroulé en huit minutes

| Temps | Démonstration | Phrase à dire |
|---|---|---|
| 0 à 45 s | Ouvrir le parcours | « Bonjour. Comment un supporter peut-il retrouver un résultat, explorer les joueurs et tester ses choix de coach dans la même application ? Nous avons construit Player’s Hub avec React en JSX. » |
| 45 s à 2 min | Finale 2025, classement de Ligue 1 et PSG | « Voici une archive de la saison 2024–2025. Le filtre est dans l’URL. Je peux donc recharger la page et garder exactement cette sélection. » |
| 2 à 3 min | Joueurs, Ligue 1, Maroc, Hakimi | « Les informations d’identité viennent des fiches ESPN. Ici, le graphique utilise des chiffres de démonstration. Nous les signalons dans l’interface. » |
| 3 à 4 min | Fantasy, mode démo, équipe exemple | « L’effectif compte quinze joueurs, dont onze titulaires. Le budget est de cent millions virtuels. Redux contrôle chaque ajout, même si le bouton est déjà désactivé. » |
| 4 à 5 min | Choisir Raya comme capitaine au lieu de Mbappé | « Mbappé vaut six points et Raya sept. Seul le bonus change. Le total passe donc de 48 à 49. » Remettre Mbappé capitaine pour retrouver l’exemple. |
| 5 à 6 min | Classement Fantasy, J1 puis Cumul | « Les mêmes règles calculent les scores de l’équipe et le podium. La composition actuelle sert aux trois simulations. » L’exemple initial donne 48 + 41 + 70 = 159. |
| 6 à 7 min | Onze type, J3, Bellingham, puis éditeur | « Le classement par poste sélectionne le 4-3-3. Le bonus du capitaine appartient à la Fantasy et ne modifie pas cette sélection. » Montrer points et starting dans src/data/fantasy.js. |
| 7 à 8 min | Tests et conclusion | « Nous avons vérifié que les résultats reconstituent les cinq classements. Pour partager une compétition réelle entre appareils, il faudrait valider les équipes côté serveur et figer les journées. » |

## Questions possibles du jury

**Pourquoi React et JSX ?** Un composant décrit une partie de l’écran à partir des données. Le même Pitch affiche le onze Fantasy et l’équipe de la semaine avec des interactions différentes.

**Pourquoi Redux Toolkit si React possède useState ?** Le profil, le marché et le classement utilisent la même équipe. Redux centralise ces données. Le choix temporaire du poste dans une fiche club reste local au composant.

**Que fait dispatch ?** Il envoie une action. Dans src/store/fantasySlice.js, addPlayer retrouve le joueur, appelle issue et ajoute son identifiant si les règles le permettent. Un sélecteur recalcule ensuite le budget.

**Pourquoi stocker des identifiants ?** Cela évite de copier chaque fiche dans la sauvegarde. L’ordre permet de retrouver les titulaires. Les sélecteurs reconstruisent les données nécessaires à chaque page.

**Comment éviter les doublons ?** Le réducteur refuse le même joueur deux fois. Le score est recalculé à partir des événements de la journée, sans l’ajouter à un ancien total.

**Comment fonctionne le routage ?** useParams lit le nom dans /players/hakimi. useSearchParams lit les filtres après le point d’interrogation. Le serveur statique renvoie index.html au rechargement d’une route.

**Que garantit la connexion ?** Elle sépare les parcours et les sauvegardes sur cet appareil. PBKDF2 évite de conserver le mot de passe en clair. Un utilisateur peut modifier le stockage du navigateur. Un vrai service nécessiterait une authentification et une autorisation côté serveur.

**Pourquoi 98 clubs et 40 fiches ?** Les données des clubs couvrent les effectifs. Seuls 40 joueurs disposent de toutes les informations de démonstration et d’un portrait. Les autres apparaissent dans les listes des clubs.

**Que prouvent les tests ?** Ils vérifient les invariants métier et la cohérence des données. Par exemple, trois points par victoire et un par nul doivent reproduire le total du club. Les vérifications visuelles restent distinctes.

**Quelles sont les limites ?** Pas de direct, pas de validation serveur, pas de véritable saison Fantasy enregistrée. La priorité suivante serait de relier les événements individuels à une source vérifiable.

## تذكير بالدارجة

- بدا بمشكل كيعيشو المشجع، ومن بعد ورّي الحل فالموقع. ما تحتاجش تقرا الكود كامل.
- إلا سولك الجوري على الداتا، فرّق بين نتائج 2024–2025 وبين النقط والأداء الفردي اللي محاكيين.
- فمثال الكابتن، حسب غير الفرق بين جوج البونيسات. الحارس كان عندو 7 والمهاجم 6، يعني المجموع كيزيد بنقطة وحدة.
- إلا تبدّل البورت ومالقيتيش الفريق، راه التخزين كيختلف حسب العنوان. دخل للديمو وجرّب الفريق الجاهز.
- حضّر جملة على الجزء اللي خدمتيه نتا شخصياً، وبيّن مثال من الكود ديالك. ما تنسبش خدمة الفريق لشخص واحد.
