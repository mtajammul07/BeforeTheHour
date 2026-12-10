/* ==========================================================================
   BEFORE THE HOUR · ALL OF THE TEXT IN THE MUSEUM
   --------------------------------------------------------------------------
   This is the only file with words in it. Every title, wall text, label,
   quotation, translation, comparison panel, note, bibliography entry, button
   and instruction on the site is here. The other files (index.html,
   gallery.js, gallery.css) hold no text of their own.

   Thesis (stated once, on the exit wall): the people who pictured the end of
   the world set it in their own world, so Islamic eschatology, in these
   images, is a way of seeing the present as much as a story about the future.

   The entrance asks "whose world is this?"; each room is one place and time;
   the exit answers.

   Where things are, top to bottom:
     1. Exhibition ............. title, subtitle, author, course
     2. Legend ................. "Text / Page / Screen"
     3. Entrance hall .......... introduction, quotation, the first object
     4. Rooms .................. I Istanbul, II The End at Court,
                                 III The Last Day, Coda Online 2012
     5. Reference pages ........ (none at present)
     6. Exit ................... the argument, Curator's Note
     7. Bibliography, credits
     8. Interface text ......... every button, heading and instruction

   Each object has: the tombstone (title, maker, book, place, date, medium,
   collection), the label (its description) and its sources. Nothing else.

   Writing rules
   Blank line (\n\n) = new paragraph. *word* = italic. **word** = bold.
   In ui.hint, [↑] shows as a keyboard key.
   Leave id and img values alone: they connect the text to the site.
   ========================================================================== */

window.EXHIBITION = {
  /* ═════════════ 1. Exhibition ═════════════ */
  draft: false,
  title: "Before the Hour",
  subtitle: "Picturing the end of the world in Islamic art",
  author: "Mustafa Tajammul",
  course: "NES 213",
  statementUrl: "https://claude.ai/artifact/E6iKjXs3RUMxE15VUGn3aG",

  /* ═════════════ 2. Legend ═════════════ */
  strata: {
    text:   { name: "Text",   line: "Qurʾān and ḥadīth, 7th–9th centuries." },
    page:   { name: "Page",   line: "Manuscript painting, about 1375–1630." },
    screen: { name: "Screen", line: "Image posted online, 2012." }
  },

  uses: {},

  /* ═════════════ 3. Entrance hall ═════════════
     Asks the question the exhibition answers at the exit. */
  intro: {
    color: "#E9D9BA",
    sources: ["Qurʾān 27:82; 39:68; 54:1", "Muslim 2937", "Muslim 2933"],
    text: "The Qurʾān and the ḥadīth describe the Last Hour in words. The Dajjāl, the false messiah, is a young man with tightly curled hair, blind in one eye, with *kāfir*, “unbeliever,” written between his eyes. A beast comes out of the earth and speaks. Gog and Magog break through a wall. An angel blows a trumpet, and everything in the heavens and on earth falls senseless.\n\nThe texts say little about what any of this looked like: what people wore, what the cities were like, who stood by and watched. Painters had to decide. This exhibition brings together eleven pages they painted between about 1375 and 1630, in Egypt or Syria, Istanbul, Iran and the Deccan, and one image posted online in 2012.\n\nAs you walk, ask of each picture: whose world is this?",
    quote: { ar: "اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ", en: "The Hour has drawn near, and the moon has split.", cite: "Qurʾān 54:1" },
    gateway: {
      id: "israfil-qazwini", stratum: "page", img: "img/israfil-qazwini-mamluk.jpg",
      title: "The archangel Isrāfīl", maker: "Mamluk painter; text of al-Qazwīnī",
      book: "ʿAjāʾib al-makhlūqāt (Wonders of Creation)", place: "Egypt or Syria",
      textDate: "text composed 13th century", date: "late 14th–early 15th century",
      medium: "Opaque watercolour and ink on paper", collection: "British Museum, London, 1963,0420,0.1",
      sources: ["The Metropolitan Museum of Art, “The Archangel Israfil,” loan record (lent by the Trustees of the British Museum)", "British Museum, 1963,0420,0.1"],
      label: "The angel blows a long horn with both hands. He wears a white turban, a gold earring and a red tunic tied with a pink sash, and he stands on a curling blue cloud of a kind that painters in the Mamluk lands took from Chinese art. The tip of the horn crosses the border of the picture. The page comes from al-Qazwīnī's *Wonders of Creation*, a thirteenth-century survey of the heavens and the earth, copied in Egypt or Syria. The line under his feet begins the next entry, on Gabriel."
    }
  },

  /* ═════════════ 4. Rooms ═════════════
     ask   = the short line shown on the room's wall and on the entrance route
     claim = what the room showed, listed only at the exit */
  rooms: [
    /* ───────────────────────── I ───────────────────────── */
    {
      id: "istanbul", n: "I", name: "Istanbul, Near the Year 1000", ar: "آخر الزمان", gloss: "ākhir al-zamān, “the end of time”",
      ask: "The signs of the Hour among Ottoman swordsmen, turbans and walls",
      claim: "Ottoman painters set the signs of the Hour among the soldiers, clothes and walls of their own city",
      color: "#3A3836", dark: true,
      sources: ["Gruber, “Signs of the Hour” (2014)", "Arpacıoğlu and Aksay (2022)", "Yaman (2012)"],
      text: "The Islamic year 1000 began in October 1591. Christiane Gruber links the illustrated Ottoman copies of the *Aḥvāl-i Ḳıyāmet* (Conditions of the Resurrection) to the expectation that gathered around that date. Five pages in this room come from Istanbul in those decades. Four belong to one such copy, Hafid Efendi 139 in the Süleymaniye Library, shown here in black-and-white reproduction.\n\nThe ḥadīth told the painters what to show: a one-eyed deceiver, a beast from the earth, peoples who drink the rivers dry. They did not say what anyone wore. So the Dajjāl fights among swordsmen with curved Ottoman blades, Medina is held by men with swords behind a brick wall, and the men who watch the Beast climb out of a hillside wear the turbans of the painter's own city. A second Istanbul book, the *Miftāḥ*, turns the same Beast into a jewelled emblem.",
      quote: { ar: "وَإِذَا وَقَعَ الْقَوْلُ عَلَيْهِمْ أَخْرَجْنَا لَهُمْ دَابَّةً مِّنَ الْأَرْضِ تُكَلِّمُهُمْ", en: "When the word falls upon them, We will bring out for them a beast from the earth that will speak to them.", cite: "Qurʾān 27:82" },
      objects: [
        { id: "dajjal-text", stratum: "text", title: "“A young man with tightly curled hair”",
          source: "Ṣaḥīḥ Muslim 2937a", narrator: "al-Nawwās b. Samʿān", compiler: "Muslim b. al-Ḥajjāj (d. 875)",
          ar: "إِنَّهُ شَابٌّ قَطَطٌ عَيْنُهُ طَافِئَةٌ",
          en: "He is a young man with tightly curled hair and a blind eye. He comes to a people and calls them, and they believe in him. He commands the sky, and it rains, and the earth, and it grows crops.",
          more: "Later in the same report, Gog and Magog are released, and the first of them drink Lake Tiberias dry." },
        { id: "dajjal-wall", stratum: "page", img: "img/ahval-dajjal-wall.jpg",
          title: "The Dajjāl at the wall of Medina", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Aḥvāl-i Ḳıyāmet (Conditions of the Resurrection)", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 11b", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.8. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 218–19", "al-Bukhārī 1881", "Steingass, *Persian–English Dictionary* (1892), 114"],
          label: "The Dajjāl looms over the wall of Medina, far larger than anyone else, with one enormous eye. His followers crowd behind him in tall caps. Inside the wall the Prophet's Companions stand with drawn swords; one raises an open hand toward him, and another puts a finger to his lips, a gesture of astonishment in Persian and Ottoman painting. In the ḥadīth, angels guard the passes into Medina (al-Bukhārī 1881). Here the city is held by men with swords behind a plain brick wall." },
        { id: "dajjal-battle", stratum: "page", img: "img/ahval-dajjal-battle.jpg",
          title: "The Dajjāl fights Sultan Aḥmad", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Aḥvāl-i Ḳıyāmet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 15b", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.9. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 219–20"],
          label: "The Dajjāl rides at the centre in a broad dark hat, one hand raised, beside a long-eared donkey. Swordsmen with curved blades fight around him, and two more men look over the ridge. The Ottoman text sets the scene at Jerusalem, where the Dajjāl fights a Muslim commander, Sultan Aḥmad, for a day and a night until Jesus is sent. Nothing on the page looks like Jerusalem. The fighters, their blades and their turbans come from the painter's Istanbul." },
        { id: "yajuj-ahval", stratum: "page", img: "img/ahval-yajuj.jpg",
          title: "Yaʾjūj and Maʾjūj, released", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Aḥvāl-i Ḳıyāmet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 18b", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.10. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 220–21", "Muslim 2937"],
          label: "Gog and Magog fill this damaged page: pale, long-haired figures who eat, haul a slab, grip a palm tree and draw a bow. One lies wrapped in an enormous ear, as the Ottoman text describes them sleeping on one ear and covering themselves with the other. In Muslim 2937 they drink Lake Tiberias dry and shoot their arrows at the sky. Unlike the other pages from this book, this one has no one in a turban. The painter kept the peoples beyond the wall outside his own world." },
        { id: "dabba-text", stratum: "text", title: "“The seal of Solomon and the staff of Moses”",
          source: "Jāmiʿ al-Tirmidhī 3187; see Ibn Mājah 4066", narrator: "Abū Hurayra", compiler: "al-Tirmidhī (d. 892)",
          ar: "تَخْرُجُ الدَّابَّةُ مَعَهَا خَاتَمُ سُلَيْمَانَ وَعَصَا مُوسَى فَتَجْلُو وَجْهَ الْمُؤْمِنِ وَتَخْتِمُ أَنْفَ الْكَافِرِ بِالْخَاتَمِ",
          en: "The Beast will come out carrying the seal of Solomon and the staff of Moses. It will make the believer's face shine, and it will stamp the unbeliever's nose with the seal.",
          more: "Al-Tirmidhī graded the report *ḥasan gharīb*; later critics judge its chain weak." },
        { id: "dabba-ahval", stratum: "page", img: "img/ahval-dabba.jpg",
          title: "The Beast of the Earth emerges", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Aḥvāl-i Ḳıyāmet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 20a", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022). The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 221–22", "Qurʾān 27:82"],
          label: "The Beast of the Earth climbs out of a hillside: a spotted body, tall dark wings, a small human face. Five men in large white turbans watch from the hilltop. One points, one holds a finger to his lips, one rests his chin on his hand. The Qurʾān (27:82) says only that a beast will come out of the earth and speak. The painter gave it an audience dressed like his own neighbours, so the sign of the Hour happens in front of them." },
        { id: "dabba-miftah", stratum: "page", img: "img/dabba-miftah.jpg",
          title: "The Beast of the Earth as an emblem", maker: "Ottoman painter",
          book: "Tercüme-i Miftāḥ-ı Cifrü'l-Cāmiʿ (Key to the Comprehensive Divination)", place: "Istanbul",
          textDate: "text composed 15th century; translated 1597–98", date: "after 1597",
          medium: "Opaque pigments and gold on paper", collection: "İstanbul Üniversitesi Kütüphanesi, TY 6624, fol. 121b (detail)",
          sources: ["Yaman, “Osmanlı Resim Sanatında Dâbbetü'l-Arz” (2012), 41–57", "al-Tirmidhī 3187"],
          label: "This Beast faces the viewer like an emblem: a crowned human head, wings of red, yellow and blue, a feathered chest, gold bracelets and anklets, and a lion's paws, set on a lavender ground scattered with flowers. One hand holds a thin staff, the staff of Moses that al-Tirmidhī 3187 says the Beast will carry. The book is a Turkish translation, finished in 1597–98, of al-Bisṭāmī's *Key to the Comprehensive Divination*, which reads the future through letters." }
      ],
      pairs: [{ title: "One Beast, two Istanbul books", a: "dabba-ahval", b: "dabba-miftah",
        sources: ["Arpacıoğlu and Aksay (2022)", "Yaman (2012)"],
        text: "Two Istanbul painters of the same years painted the same creature. The *Aḥvāl* painter told it as an event: the Beast climbs out of a hill while men in turbans point and stare. The *Miftāḥ* painter, working on a book that reads the future through letters, made it an emblem, frontal and jewelled, with nobody watching. One shows the sign arriving among his neighbours. The other shows a sign to be studied and decoded.",
        table: { cols: ["Aḥvāl-i Ḳıyāmet, fol. 20a", "Miftāḥ al-jafr"], rows: [["The Beast", "On hooves, seen from the side", "Frontal, with hands, bracelets and lion's paws"], ["Who watches", "Five men in turbans", "No one"], ["The book", "An account of the Last Days", "Divination through letters"]] } }]
    },

    /* ───────────────────────── II ───────────────────────── */
    {
      id: "court", n: "II", name: "The End at Court", ar: "يُوَاطِئُ اسْمُهُ اسْمِي", gloss: "“His name will match my name”",
      ask: "The End in the books of shahs and sultans",
      claim: "Each court painted the End in its own image, down to the face of the Mahdī",
      color: "#C98B7A", dark: false,
      sources: ["Farhad and Bağcı, *Falnama* (2009)", "Khalili Collection, MSS 979, record", "Chester Beatty Library, CBL T 414 and Per 395.1, records", "Gruber, “Signs of the Hour” (2014), 49"],
      text: "The three books in this room were made for rival courts: the Safavid shahs of Iran, the Qutb Shahi sultans of Golconda in the Deccan, and the Ottoman sultans. Two are *fālnāmas*, books of omens. A reader opened one at random, looked at the painting and read the prediction written opposite it, so a picture of the End could answer a question about the reader's own future.\n\nEach painter dressed the End for his court. Iskandar (Alexander), whom Persian tradition identified with the Qurʾān's builder of the wall against Gog and Magog, sits like a shah under a canopy while dīvs, the demons of Persian epic, carry the blocks. At Golconda the Dajjāl kneels in the clothes of a Deccani nobleman. The Mahdī appears twice: veiled and haloed beside Jesus in a book made for a Shiʿi court in India, and seated with a book in an Ottoman history of the world.",
      quote: { ar: "يُوَاطِئُ اسْمُهُ اسْمِي وَاسْمُ أَبِيهِ اسْمَ أَبِي", en: "His name will match my name, and his father's name my father's.", cite: "Abū Dāwūd 4282" },
      objects: [
        { id: "wall-text", stratum: "text", title: "“Bring me blocks of iron”",
          source: "Qurʾān 18:95–96", narrator: "", compiler: "Scripture, 7th century",
          ar: "آتُونِي زُبَرَ الْحَدِيدِ حَتَّىٰ إِذَا سَاوَىٰ بَيْنَ الصَّدَفَيْنِ قَالَ انفُخُوا حَتَّىٰ إِذَا جَعَلَهُ نَارًا قَالَ آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا",
          en: "“Bring me blocks of iron.” When he had filled the gap between the two mountainsides, he said, “Blow,” and when he had made it glow like fire, he said, “Bring me molten copper to pour over it.”" },
        { id: "yajuj-falnama", stratum: "page", img: "img/iskandar-wall-falnama.jpg",
          title: "Iskandar oversees the building of the wall", maker: "Safavid court painter",
          book: "Dispersed Fālnāma (Book of Omens)", place: "Iran, probably for Shah Ṭahmāsp", date: "ca. 1550–60",
          medium: "Opaque watercolour, ink and gold on paper", collection: "Chester Beatty Library, Dublin, Per 395.1",
          sources: ["Chester Beatty Library, Per 395.1, collection record", "Farhad and Bağcı, *Falnama* (2009)", "Qurʾān 18:95–96"],
          label: "Iskandar sits under a canopy dressed as a shah, turning toward two men in flaming haloes, identified as the prophets Khiḍr and Ilyās. Courtiers stand at right with their hands on their chests. Below, spotted and horned dīvs in gold collars haul and lay blocks beside labourers in turbans. In the Qurʾān (18:95–96) the wall is made of iron and sealed with molten copper. Here it is a royal building site, and the demons of Persian epic are the work crew." },
        { id: "isa-falnama", stratum: "page", img: "img/isa-falnama-deccan.jpg",
          title: "Jesus kills the Dajjāl, watched by the Imām Mahdī", maker: "Deccan court painter, probably Golconda",
          book: "Fālnāma (Book of Divination)", place: "India, the Deccan, for the Qutb Shahi court", date: "ca. 1610–30",
          medium: "Ink, opaque watercolour, gold and silver on paper", collection: "Nasser D. Khalili Collection of Islamic Art, London, MSS 979, fol. 4b",
          sources: ["Nasser D. Khalili Collection, MSS 979, collection record (fol. 4b)", "Muslim 2897", "Muslim 2937"],
          label: "Jesus, his head wrapped in flames, drives his lance into the Dajjāl, who kneels with one arm thrown up. The Dajjāl wears a black robe with gold buttons, a white turban with a jewelled ornament, and a sword in a gold scabbard: he is dressed like a Deccani nobleman. Onlookers fill the city wall and the hill above, where a veiled figure with a flaming halo watches. The book's own heading names him the Imām Mahdī. In Muslim 2897, Jesus kills the Dajjāl and shows the people his blood on the lance." },
        { id: "mahdi-text", stratum: "text", title: "“A man from my house”",
          source: "Sunan Abī Dāwūd 4282; see al-Tirmidhī 2230", narrator: "ʿAbd Allāh b. Masʿūd", compiler: "Abū Dāwūd al-Sijistānī (d. 889)",
          ar: "لَوْ لَمْ يَبْقَ مِنَ الدُّنْيَا إِلَّا يَوْمٌ لَطَوَّلَ اللَّهُ ذَلِكَ الْيَوْمَ حَتَّى يَبْعَثَ فِيهِ رَجُلًا مِنِّي أَوْ مِنْ أَهْلِ بَيْتِي يُوَاطِئُ اسْمُهُ اسْمِي وَاسْمُ أَبِيهِ اسْمَ أَبِي",
          en: "If only one day of this world remained, God would lengthen that day until He sent a man from me, or from my house, whose name matches my name and whose father's name matches my father's.",
          more: "Other versions add that he will fill the earth with justice as it has been filled with oppression." },
        { id: "mahdi-zubdat", stratum: "page", img: "img/mahdi-zubdat.jpg",
          title: "Imām Muḥammad al-Mahdī", maker: "Ottoman court workshop; text by Seyyid Lokmān",
          book: "Zubdat al-Tavārīkh (Cream of Histories)", place: "Istanbul", date: "late 16th century",
          medium: "Opaque pigments and gold on paper", collection: "Chester Beatty Library, Dublin, CBL T 414, fol. 129r (detail)",
          sources: ["Chester Beatty Library, CBL T 414, collection record", "Gruber, “Signs of the Hour” (2014), 49", "Abū Dāwūd 4282"],
          label: "The Mahdī sits cross-legged in a green turban and a blue robe, a red book in one hand and the other held out, palm up, as if he is speaking. A gold roundel names him Imām Muḥammad al-Mahdī. Abū Dāwūd 4282 promises a man from the Prophet's family whose name matches his, and the green turban marks that descent. The book is the *Zubdat al-Tavārīkh*, Seyyid Lokmān's history of the world for the Ottoman court, laid out as a family tree from Adam to the sultans." }
      ],
      pairs: [{ title: "Whose Mahdī?", a: "isa-falnama", b: "mahdi-zubdat",
        sources: ["Khalili Collection, MSS 979, record", "Gruber, “Signs of the Hour” (2014), 49"],
        text: "Both books were made for royal courts within a few decades of each other. At Golconda, where the Qutb Shahi rulers were Shiʿi, the Mahdī stands beside Jesus at the end of time, his face veiled and his head in flames. The Ottoman *Zubdat* seats him among the Prophet's descendants as a calm scholar with a book, and its roundel names him the way Twelver Shiʿis name their twelfth imam. Each court found a place for him in the story it wanted to tell.",
        table: { cols: ["Deccan Fālnāma", "Zubdat al-Tavārīkh"], rows: [["Court", "Golconda (Shiʿi)", "Istanbul (Sunni)"], ["The Mahdī", "Veiled, haloed, watching from a hill", "Seated, holding a book"], ["Where he belongs", "At the end of time, beside Jesus", "In a line of descent from the Prophet"]] } }]
    },

    /* ───────────────────────── III ───────────────────────── */
    {
      id: "last", n: "III", name: "The Last Day", ar: "يَوْمُ الْقِيَامَةِ", gloss: "yawm al-qiyāma, “the Day of Resurrection”",
      ask: "The angels of the end, crowned like princes",
      claim: "Even the angels of the last day wear the dress of the painter's court",
      color: "#6F6B66", dark: true,
      sources: ["Arpacıoğlu and Aksay (2022), 213–15", "Qurʾān 39:68"],
      text: "The last two Hafid Efendi pages show the end itself. Isrāfīl sounds the trumpet that, in the Qurʾān (39:68), strikes everyone in the heavens and on earth senseless. ʿAzrāʾīl, the Angel of Death, takes his own soul once no other is left. The painter gave both angels crowns, patterned robes and knotted sashes, and stood them on a strip of ground under trees. The last day looks like a ceremony at court.\n\nCompare Isrāfīl with the angel at the entrance, painted some two centuries earlier in Egypt or Syria with a turban and an earring. It is the same angel, dressed for a different court.\n\nThe manuscript goes on to the Prophet, the Judgment and hell.",
      quote: { ar: "وَنُفِخَ فِي الصُّورِ فَصَعِقَ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ إِلَّا مَن شَاءَ اللَّهُ", en: "The trumpet is blown, and all in the heavens and on earth fall senseless, except whom God wills.", cite: "Qurʾān 39:68" },
      objects: [
        { id: "israfil-text", stratum: "text", title: "“The trumpet will be blown”",
          source: "Qurʾān 39:68; al-Tirmidhī 2431", narrator: "", compiler: "Scripture, 7th century; al-Tirmidhī (d. 892)",
          ar: "وَنُفِخَ فِي الصُّورِ فَصَعِقَ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ إِلَّا مَن شَاءَ اللَّهُ ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ فَإِذَا هُمْ قِيَامٌ يَنظُرُونَ",
          en: "The trumpet is blown, and all in the heavens and on earth fall senseless, except whom God wills. Then it is blown a second time, and at once they are standing, looking on.",
          more: "Al-Tirmidhī 2431: the Prophet asks how he can be at ease when the owner of the horn has put it to his mouth and is listening for the order to blow." },
        { id: "israfil-ahval", stratum: "page", img: "img/ahval-israfil.jpg", feature: true,
          title: "Isrāfīl with the trumpet", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Aḥvāl-i Ḳıyāmet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 22a", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.3. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 213–14", "Qurʾān 39:68"],
          label: "Isrāfīl, crowned and winged, holds a long trumpet to his mouth with both hands. The tube folds back on itself, then splits into four branches that end in four bells, and the bells run out of the picture into the margin. The Ottoman text gives the trumpet four branches: one beneath God's Throne, one beneath the seven earths, one in the west and one in the east. The Qurʾān names the trumpet without describing it. On these six pages, nothing else leaves the frame." },
        { id: "azrail-ahval", stratum: "page", img: "img/ahval-azrail.jpg", dim: true,
          title: "The Angel of Death takes his own soul", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Aḥvāl-i Ḳıyāmet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 23b", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.4. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 215"],
          label: "ʿAzrāʾīl stands alone, crowned like Isrāfīl, in a patterned kaftan with a long knotted sash, and raises one hand beside his eye. In the Ottoman text, as Arpacıoğlu and Aksay summarise it, once every other soul has been taken he is ordered to take his own, lies down, and puts a finger into his eye. The painter kept him on his feet. Death here has no skeleton and no scythe. He looks like an officer of the court carrying out a last order." }
      ],
      pairs: [{ title: "One angel, two courts", a: "israfil-qazwini", b: "israfil-ahval",
        sources: ["The Metropolitan Museum of Art, “The Archangel Israfil”", "Arpacıoğlu and Aksay (2022), 213–14"],
        text: "Two painters, about two centuries apart, showed the angel of the trumpet. The Mamluk painter gave him a white turban, an earring, a red tunic and a Chinese-style cloud to stand on. The Ottoman painter gave Isrāfīl a crown, a patterned robe and a four-belled trumpet. Each dressed the angel of the last day like the grandest people he knew.",
        table: { cols: ["Qazwīnī, Egypt or Syria", "Aḥvāl, Istanbul"], rows: [["Date", "Late 14th–early 15th century", "Late 16th–early 17th century"], ["Headdress", "White turban with a tassel", "Crown"], ["Clothes", "Red tunic, green robe, pink sash", "Patterned robe, sash"], ["Instrument", "One straight horn", "A folded trumpet with four bells"]] } }]
    },

    /* ───────────────────────── Coda ───────────────────────── */
    {
      id: "online", n: "Coda", name: "Online, 2012", ar: "الدجال", gloss: "al-Dajjāl",
      ask: "The same figure, in the symbols of today",
      claim: "The 2012 image does what the painters did, with the symbols of its own moment",
      color: "#1E1C1B", dark: true,
      note: "This room shows an image that uses an antisemitic symbol. The label names it and does not repeat its claims.",
      sources: ["Damir-Geilsdorf and Franke (2015), 411–16", "Muslim 2933", "Cuciniello, “The Dajjāl” (2022), 127"],
      text: "This image circulated on social media from 2012, signed by an unidentified studio. It keeps the two marks the ḥadīth give the Dajjāl, a blind eye and *kāfir* between the eyes, and fills everything else with the symbols of its own moment: 666 from the Book of Revelation, the eye in a triangle and the pyramids of conspiracy theories, and a six-pointed star used in a long tradition of antisemitic imagery.\n\nIt does what the painters in the earlier rooms did. It sets the End in the present its maker knew. It is one image, and it does not speak for Muslim apocalyptic material online as a whole. Sabine Damir-Geilsdorf and Lisa Franke, writing on popular Arabic books about the signs of the Hour, describe the signs being reread as present-day events.",
      quote: { ar: "مَكْتُوبٌ بَيْنَ عَيْنَيْهِ كَافِرٌ", en: "Between his eyes is written *kāfir*.", cite: "Muslim 2933" },
      objects: [
        { id: "kafir-text", stratum: "text", title: "“Every Muslim will read it”",
          source: "Ṣaḥīḥ Muslim 2933c; see al-Bukhārī 7131", narrator: "Anas b. Mālik", compiler: "Muslim b. al-Ḥajjāj (d. 875)",
          ar: "الدَّجَّالُ مَمْسُوحُ الْعَيْنِ مَكْتُوبٌ بَيْنَ عَيْنَيْهِ كَافِرٌ",
          en: "The Dajjāl's eye is wiped out, and between his eyes is written *kāfir*. Then the Prophet spelled it out, k-f-r, and said: every Muslim will read it." },
        { id: "dajjal-digital", stratum: "screen", img: "img/dajjal-digital-2012.jpg",
          title: "“The False Messiah”", maker: "Unidentified digital artist, signed “…Studio ©2012”",
          book: "Social-media repost", place: "Online", date: "2012",
          medium: "Digital image", collection: "Source unknown; repost watermark “Sensi Media”",
          sources: ["Damir-Geilsdorf and Franke (2015), 414–16", "Muslim 2933", "Cuciniello, “The Dajjāl” (2022), 127"],
          label: "The face is framed in a white hood, with long hair and a beard that recall Western pictures of Christ, the messiah the Dajjāl imitates. The right eye is stitched shut and *kāfir* is written across the forehead, as in the ḥadīth. Stitches cross the forehead and the neck, and studs pierce the nose and lips. Around the head are the number 666 (Revelation 13:18), an eye in a triangle and four pyramids. What appears to be a six-pointed star hangs from one ear." }
      ],
      pairs: [{ title: "One eye, around 1600 and in 2012", a: "dajjal-wall", b: "dajjal-digital",
        sources: ["Arpacıoğlu and Aksay (2022), 218–19", "Muslim 2933"],
        text: "Both pictures identify the Dajjāl by his eye. Around 1600 an Ottoman painter put him outside Medina, among swordsmen and men in turbans. In 2012 an unknown artist put him in a field of numbers and symbols taken from Christian prophecy and conspiracy theories. The ḥadīth supplied the eye both times. Everything around it came from the artist's own present.",
        table: { cols: ["Aḥvāl, fol. 11b", "Online, 2012"], rows: [["Setting", "Medina, in the Prophet's lifetime", "No place; a field of symbols"], ["Around him", "Swords, turbans, a brick wall", "666, pyramids, an eye in a triangle"], ["From the ḥadīth", "One eye", "A blind eye and *kāfir*"]] } }]
    }
  ],

  /* ═════════════ 5. Reference pages, shown only inside a comparison ═════════════ */
  refs: [],

  /* ═════════════ 6. Exit: the argument, stated once ═════════════ */
  exit: {
    title: "The End, in the present",
    thesis: "The people who pictured the end of the world set it in their own world, so Islamic eschatology, as these images show it, is a way of seeing the present as much as a story about the future.",
    text: "The Qurʾān and the ḥadīth gave every artist here the same few figures and signs: an angel with a trumpet, a one-eyed deceiver, a beast from the earth, peoples behind a wall, a Mahdī from the Prophet's family. What surrounds those figures changes every time. A Mamluk angel stands on a Chinese cloud. Ottoman swordsmen fight the Dajjāl, and Ottoman men watch the Beast. A Safavid shah oversees the wall, and a Deccani nobleman dies under Jesus's lance. Each court gave the Mahdī the face it wanted. In 2012 the Dajjāl wears the symbols of internet conspiracy.\n\nNone of these pictures puts the End somewhere far away. Each brings it into a city, a court or a screen its viewers knew, and asks them to look for its signs there.",
    yourTurn: "Find a picture of the end of the world made in your own lifetime, in a film, a poster or a feed. Which parts come from scripture, and which from the moment it was made?",
    note: "**How the works were chosen.** The pages show the figures of the Last Hour named in the Qurʾān and ḥadīth, together with the angels of the end, drawn from book painting of about 1375–1630. One image from 2012 shows that the same figures are still being pictured today. The exhibition saves its argument for the last wall, so that visitors can reach it from the pictures first.\n\n**What is absent.** The Prophet is not on the walls, although he appears, veiled, in the Ottoman manuscript shown here. Christiane Gruber shows that the Prophet's ascension was the earliest setting for this kind of imagery, and Klas Grinell that museums tend to leave such images out. Also absent: the Judgment, paradise and hell, and material from North Africa, Southeast Asia and sub-Saharan Africa.\n\n**Limits.** The six Ottoman pages are shown in black-and-white reproduction from one article, and what their text says is known here through that article's summaries. Every manuscript page here was cut from, or photographed out of, a book that was held and read. “Islamic art” is itself a contested category (Blair and Bloom)."
  },

  /* ═════════════ 7. Bibliography and credits ═════════════ */
  bibliography: [
      "Arpacıoğlu, Sabriye Hilal, and Esra Aksay. “Süleymaniye Kütüphanesi Hafid Efendi 139 Numaraya Kayıtlı Ahvâl-i Kıyâmet Adlı Eserdeki Gerçeküstü Varlıkların Analizi.” *Türk Dünyası Araştırmaları* 132, no. 260 (2022): 207–32.",
      "Blair, Sheila S., and Jonathan M. Bloom. “The Mirage of Islamic Art: Reflections on the Study of an Unwieldy Field.” *Art Bulletin* 85, no. 1 (2003): 152–84.",
      "Cuciniello, Antonio. “Investigating a Controversial Islamic Apocalyptic Figure: The Dajjāl.” *Islam and Christian–Muslim Relations* 33, no. 2 (2022): 125–43.",
      "Damir-Geilsdorf, Sabine, and Lisa M. Franke. “Narrative Reconfigurations of Islamic Eschatological Signs.” *Archiv Orientální* 83, no. 3 (2015): 411–40.",
      "Farhad, Massumeh, and Serpil Bağcı. *Falnama: The Book of Omens*. Washington, DC: Arthur M. Sackler Gallery, 2009.",
      "Grinell, Klas. “Muhammad at the Museum.” *Religions* 10 (2019).",
      "Gruber, Christiane. “Signs of the Hour: Eschatological Imagery in Islamic Book Arts.” *Ars Orientalis* 44 (2014): 40–60.",
      "Steingass, Francis Joseph. *A Comprehensive Persian–English Dictionary*. London, 1892. Entry “angusht,” p. 114.",
      "Yaman, Bahattin. “Osmanlı Resim Sanatında Dâbbetü'l-Arz.” *Süleyman Demirel Üniversitesi İlahiyat Fakültesi Dergisi* 29 (2012): 41–57.",
      "Collection records: British Museum, 1963,0420,0.1, and The Metropolitan Museum of Art, “The Archangel Israfil”; Chester Beatty Library, CBL T 414 and Per 395.1; Nasser D. Khalili Collection of Islamic Art, MSS 979.",
      "Primary texts: the Qurʾān; al-Bukhārī, *Ṣaḥīḥ*; Muslim, *Ṣaḥīḥ*; Abū Dāwūd, *Sunan*; al-Tirmidhī, *Jāmiʿ*; Ibn Mājah, *Sunan* (numbered as on sunnah.com)."
  ],

  credits: [
    "Images reproduced for study from the holding collections named on each label: British Museum, London; Chester Beatty Library, Dublin; Nasser D. Khalili Collection of Islamic Art; Süleymaniye Library, Istanbul (via Arpacıoğlu and Aksay 2022); İstanbul Üniversitesi Kütüphanesi.",
    "Qurʾān and ḥadīth translations are the curator's working renderings. Summaries of the Ottoman text follow Arpacıoğlu and Aksay. Ḥadīth are numbered as on sunnah.com.",
    "The 2012 image is reproduced as evidence of circulation. Its artist is unidentified."
  ],

  /* ═════════════ 8. Interface text: every button, heading and instruction ═════════════ */
  ui: {
    /* Places */
    entranceHall: "Entrance hall",
    entranceShort: "Entrance",            // floor-plan label
    room: "Room",                         // shown before the room number: "Room I a"
    exit: "Exit",

    /* Walking and the floor plan */
    hint: "Scroll, drag or press [↑] to walk. Click a work, a wall text or a comparison to look closer.",
    nearPrompt: "Click it, or press Enter, to look closer",
    floorPlan: "Floor plan",
    floorPlanSub: "Click a room to walk there, or a mark to look at a work.",

    /* Entrance hall walls */
    aboutExhibition: "About this exhibition",
    clickIntro: "Click to read the introduction",
    howToRead: "How to read the rooms",
    keyWall: "Each room is one place and time: Ottoman Istanbul, the courts of Iran, the Deccan and Istanbul, the last pages of an Ottoman book, and the internet in 2012. Look at the clothes, the buildings and the people watching.",
    argumentIntro: "The route",

    /* Room walls */
    clickRoom: "Click to read the room text",
    inThisRoom: "In this room",
    contentNote: "Content note",
    screenSign: "Twenty-first century",   // sign at the partition before the screen layer

    /* Object cards and labels */
    compare: "Compare",
    comparison: "Comparison",
    comparisonImage: "Comparison image",
    imageToAdd: "Image to be added",
    notShown: "Not shown",
    notHung: "Not hung",
    noImage: "No image",
    bwDefault: "Shown in black-and-white reproduction; the original is painted.",
    narratedBy: "Narrated by",
    translationNote: "Curator's working translation.",
    lookCloser: "Look closer",
    sources: "Sources",
    fullScreen: "View full screen (F)",
    fullScreenShort: "View full screen",
    fullScreenTitle: "Click to view full screen",

    /* Exit */
    readOne: "Read one yourself",
    argumentLabel: "The argument",
    argumentExit: "What each room showed",
    noteTitle: "Curator's Note",
    noteTeaser: "How the works were chosen, what is absent, and the limits of this exhibition.",
    clickNote: "Click to read the note",
    clickExit: "Click to read the closing text and the bibliography",
    readNote: "Read the Curator's Note →",
    readStatement: "Read the curatorial statement",
    bibliography: "Bibliography",

    /* Full-screen viewer */
    zoomFit: "Fit",
    zoomClose: "Close ×",
    zoomHint: "Scroll or pinch to zoom, drag to move, double-click to jump in. Esc to close.",

    /* Screen-reader labels (read aloud, not shown on screen) */
    galleryAria: "Exhibition gallery. Walk with the scroll wheel or arrow keys; click a work to look closer.",
    planAria: "Floor plan: click to walk there",
    floorPlanAria: "Floor plan of the exhibition",
    close: "Close",
    prevObject: "Previous object",
    nextObject: "Next object",
    backToGallery: "Back to the gallery",
    fullScreenAria: "Full-screen view",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",

    /* Placeholders, shown only if draft: true and a text is empty */
    draftIntro: "Introduction to write.",
    draftRoom: "Room text to write.",
    draftLabel: "Label to write.",
    draftPanel: "Panel to write.",
    draftExit: "Closing wall to write."
  }
};
