# Game design

## Idea

A handheld-style RPG (top-down exploration, characters to talk to, battles, an album to complete). The enemies are **inner vices**, and the collection is the **branches of faith**. Hamza learns through his mistakes: a wrong answer leads to a gentle lesson, never a game over. His personality grows: at first he repeats his grandfather's words, and by the end he speaks with the Book of Allah on his own.

## Core systems

- **Iman Album:** 35 cards, the branches of faith ("Faith has seventy-some branches", Muslim 35), each with its proof. A new card gives +2 Iman.
- **Iman meter (0–100):**
  - It rises with knowledge (school, the Imam's lessons), daily Qur'an, praying in congregation, Jumu'ah and good deeds.
  - It falls with sinful choices, weighted by severity:
    - major sins (−5 to −8): disobeying parents, lying, shirk, amulets, breaking the fast on purpose, cruelty to animals;
    - medium (−2 to −4): mockery, showing off, abandoning the oppressed, talking during the khutba;
    - minor (−1).
  - A day without knowledge or Qur'an costs −3. Iman makes battles and debates stronger.
- **Battles:**
  - Against vices (Laziness, Anger, Lying, Envy…), with cards as moves. Du'a helps only together with action ("Tie it, and trust").
  - Real dangers (wolf, scorpion, bully) are met with tools and proportional self-defense.
- **Debates:**
  - The forest sorcerer: Hamza alone, with verses.
  - Grandpa's TAWHID vs SHIRK battle at the darih: the player picks which proof answers each claim.
- **Names of Allah** discovered through the story.
- **School** rotates by day (math, reading, science), with generated math problems.
- **Two clocks:** the real prayer times pause the game; the game clock runs a full day in about an hour, with its own sky, adhan scene (Bilal on the minaret), telescopes and shadow stick.

## Chapters

Only the first pillar is open at the start. Each chapter unlocks only after the whole story of the one before it has been played; there is no preview or chapter select. The START menu has a **Five Pillars** page that shows each pillar as completed, in progress (with the next step) or locked.

**Chapter 2 code.** In Chapter 1 the player earns a 12-digit code in three parts: after the stars with Grandpa, after the dream of the idols, and after Grandpa's battle at the darih. Hamza writes each part in his notebook, and the code is shown in the Journal and on the Five Pillars page. On the title screen, **Enter a code** opens Chapter 2 directly with Chapter 1 counted as completed. This is useful on another device, or after the browser's data was cleared. Each new game gets one of 10 codes at random. The last digit of each group of four is a check digit, so typos are caught. The codes live, scrambled, in `src/features/chapter-codes.js`; the list itself is kept by the author, not in this repository.

**Chapter 3 code.** Chapter 2 gives a second 12-digit code the same way: part 1 after learning wudu and the prayer, part 2 after the funeral prayer of Ammi Driss, part 3 after the eclipse prayer. **Enter a code** accepts either code, and a Chapter 3 code opens Ramadan with Chapters 1 and 2 counted as completed.


1. **Tawhid.**
   - The stars on Lookout Hill with Grandpa (Ibrahim, 6:76–79). Karim's "the universe made itself" (52:35). The dream of the idols (21:51–70). The Names of Allah hunt.
   - The **Guarding Tawhid** arc:
     - Si Brahim's oaths ("swear by Allah or keep silent", Bukhari 6646);
     - the forest picnic, lost at night, the friends' amulets, the way home by the stars;
     - the darih of Sidi Lahcen with Grandpa: du'a to Allah directly (2:186), no sacrifice to other than Allah (6:162);
     - Grandpa's battle against Si Hmad, keeper of the money jar.
   - Finale with Imam Yusuf: the *meaning* of La ilaha illa Allah (Hamza was born Muslim), then its seven conditions.
2. **Salat**, in four missions (Ramadan waits until all four are done):
   1. Uncle Bilal teaches the conditions (animated wudu, the qibla scene, the qamis and qalansuwa); Imam Yusuf teaches the prayer step by step; khushu' with Anas. *Code part 1.*
   2. The next day, Ammi Driss collapses by his bench. Hamza runs to fetch Lalla Fatima, Mr. Joseph calls the doctor, and Ammi Driss is carried to the hospital, where he dies. The next day after Dhuhr, Hamza goes with Dad and Grandpa to a full mosque; the Imam first checks his prayer, then teaches the janaza; the prayer is seen from behind the rows, shoulder to shoulder (Bukhari 719). Cemetery (Bukhari 1325), then comforting Lalla Fatima. *Code part 2.*
   3. Ilyas's fields are dying of thirst. The Imam announces salat al-istisqa at the musalla: two rak'ahs, istighfar (71:10–12), the cloak turned (Bukhari 1012), hands raised with their backs to the sky (Muslim 896), then clouds and rain. Ilyas teaches "we were given rain by the grace of Allah" (Bukhari 846).
   4. The TV news at home announces a solar eclipse for the next morning. At 9:00 the sky darkens, Bilal calls "as-salatu jami'ah"; a villager's "the sun is mourning Driss" is corrected (Bukhari 1043); the Imam teaches two rak'ahs with two ruku' each (Bukhari 1046) and dhikr, du'a, prayer and charity (Bukhari 1044). *Code part 3*, then Ramadan.
   - At every prayer time Hamza can join the congregation: a real prayer in the rows, rak'ah by rak'ah.
   - Side quest **The heaviest lift** (from chapter 2): Abololy, the village strongman, lifts a barbell all day at the street gym north of the souk, boasts and mocks Hamza, and never comes to Fajr. The first three times Hamza only answers "...". The fourth time he speaks: the strong believer is better (Muslim 2664), but heavier than any barbell is a warm bed on a cold Fajr. That night Hamza walks into Abololy's dream: the adhan says "as-salatu khayrun mina-n-nawm", and the player helps Abololy lift his blanket by pressing A and B in turn. The next morning Abololy is in the Fajr row beside Hamza (Muslim 657), and from then on he prays Fajr at the mosque every day.
3. **Siyam.** The new crescent, suhoor, sincerity, forgiveness, the iftar plate for the non-Muslim neighbour, zakat al-fitr, Eid. The sorcerer in the forest: Hamza alone with the Qur'an.
4. **Zakat** (Hamza is grown up). Savings, sheep and crops, the eight categories of recipients, giving with dignity.
5. **Hajj** with Mom: ihram, tawaf, sa'i, Arafah, the stoning on the 10th.

## World

- Nour Village and its painted map.
- The quarter (school, neighbours, musalla), the fields (sheep, corn), Lookout Hill (north telescope, shadow stick), the cedar forest, and the darih of Sidi Lahcen.
- Two sea capes near Tangier:
  - **Cape Malabata** to the east: false and true dawn, sunrise.
  - **Cap Spartel** to the west, with its lighthouse: sunset, the red twilight, Isha.

## Daily life

- The weekday shows under the clock (Friday: Jumu'ah; Sunday: souk day).
- **School** (chapters 1–3, every day except Friday): class is from 10:00 to 11:00. At 10:00 a reminder appears; if Hamza is not in class at 11:00, Ammi Hassan the caretaker arrives on his bicycle ("School! School!") and takes him there.
- **Bedtime:** at 20:30 (or a quarter of an hour after Isha, if later) Hamza goes home to sleep, except during story scenes with adults (the forest picnic).
- **Souk al-Had** (west of the quarter) opens on Sundays: vegetables, fruit, bread, spices, meat and poultry. Sellers talk about the drought and the rain, the honest scale (83:1–3) and halal slaughter (Muslim 1955).
- **Hospital** next to the souk: a ground floor (reception, emergency, consultation, radiology, pharmacy, laboratory) and two floors of patient rooms, operating theatres, intensive care and recovery. Visiting a patient once a day gives Iman (Muslim 2568). The rooms are ready for future stories.

## Tone

- Warm, gentle and respectful.
- Advice is given with wisdom and in private.
- Neighbours of other faiths are treated with kindness and their rights are respected (60:8).
- Elders teach with charisma. Hamza's growth is the heart of the story.

## Ideas for later

- Laylat al-Qadr.
- More cards, toward the 70+ branches.
- The evil eye and ruqyah done right; horoscopes; superstitions about days and birds.
- Side-view sprites for characters; painted Hajj backdrops.

## Art sheets

- `assets/art/atlas.png` holds the original sprites and buildings. The game cuts them by exact positions, so **never replace this file**. Add new sheets under new names instead.
- `assets/art/atlas2.png`: the creator's second sheet. The game takes the hospital, the ambulance and the bicycle from it (`src/world/atlas2-art.js`).
- `assets/art/people2.png` (15 villagers × 5 poses) and `assets/art/strongman.png` (Abololy): run `python3 tools/cut-people2.py` after changing them. It writes `people2-sprites.png`, `abololy.png` and `src/graphics/people2-data.js`: the cut-outs, the back views and the leg measurements for walking. `src/features/people2.js` says who each villager plays.
- **The new cast** (`tools/cut-cast.py`, `src/features/cast.js`): every look number gets a new figure from `atlas2.png` or `people2.png`, front and back, with leg measurements, so every scene in every file shows the new figure. Hamza walks with real side frames.
- **The hospital** (`tools/cut-hospital.py`, `src/world/hospital2.js`): the creator's painted plan, two floors shown at twice their size (a bed is about 2 × 3 tiles). Walls and furniture are listed as rectangles in `hospital2.js`. Staff and patients come from `hospital-staff.png` (looks 200–211, side-walking frames, IV poles, wheelchairs, paramedics with a stretcher).
- **The village** (`tools/build-village.py`, `src/world/village2.js`): the painted village with its old buildings erased and the new ones pasted in, each door on its old doorway; walls follow the new outlines. **The quarter** (`src/world/quarter2.js`): the madrasa school and the green and brown houses. **The souk** (`src/world/souk2.js`): the new stalls; the butcher's row, a carpet seller and a msemen cart are open every day.
