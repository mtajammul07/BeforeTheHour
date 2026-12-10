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

   The entrance sets out what the texts say and what they left to the
   painters; each room is one place and time; the exit states the argument.

   Where things are, top to bottom:
     1. Exhibition ............. title, subtitle, author, course
     3. Entrance hall .......... introduction and quotation (no artwork)
     4. Rooms .................. I Istanbul, II The End at Court,
                                 III The Last Day, Coda Online 2012
     5. Reference pages ........ (none at present)
     6. Exit ................... the argument
     7. Credits (the bibliography is in the reflection paper)
     8. Interface text ......... every button, heading and instruction

   Each object has: the tombstone (title, maker, book, place, date, medium,
   collection), the label (its description), its sources, and a who: [...]
   line naming the figures it shows (their context is in 3b, Who's who).

   House style (from the curator's own rewrite of the introduction)
   - Names without diacritics in running text: Quran, Dajjal, Israfil,
     Azrail, Mahdi, Kaafir. Keep ḥadith as written. Published titles in the
     bibliography keep their original spelling.
   - Gloss a term in parentheses: *Kaafir* (unbeliever), *falnamas* (books
     of omens). "the Prophet (PBUH)" at the first mention in each text.
   - Future tense for what scripture says will happen ("will come out",
     "will blow"); present tense for what a painting shows.
   - Sentences of roughly 12-30 words. No fragments or very short punchy
     lines; join a short sentence to its neighbour with "and", "while" or a
     participle. No rhetorical questions on the walls.
   - Two moves: what the texts say, then a turn ("However,", "In contrast,",
     "As a result,", "In this way,") to what the painter did.
   - Formal verbs: portray, depict, identify; "artifacts" for the works.
   - American spelling: color, center, jeweled, labor, summarize.

   Writing rules
   Blank line (\n\n) = new paragraph. *word* = italic. **word** = bold.
   In ui.hint, [↑] shows as a keyboard key.
   Leave id and img values alone: they connect the text to the site.
   ========================================================================== */

window.EXHIBITION = {
  /* ═════════════ 1. Exhibition ═════════════ */
  draft: false,
  title: "Before the Hour",
  subtitle: "Illustrations on the end of the world in Islamic art",
  author: "Mustafa Tajammul",
  course: "NES 213 | Prof. Tobias Scheunchen",
  statementUrl: "",

  uses: {},

  /* ═════════════ 3. Entrance hall ═════════════
     Asks the question the exhibition answers at the exit. No artwork hangs here;
     to hang one, add  gateway: { ...object... }  inside intro. */
  intro: {
    color: "#E9D9BA",
    sources: ["Quran 27:82; 39:68; 54:1", "Muslim 2937", "Muslim 2933"],
    text: "The Quran and the ḥadith portray the end of the world through words. The Dajjal, the false messiah, is a young man with tightly curled hair, blind in one eye, with *Kaafir* (unbeliever) written between his eyes. A beast will come out of the earth and speak to the people. Gog and Magog break through their wall, wreaking havoc on the earth. The angel Israfil will blow his trumpet, and everything in the heavens and on earth will pass away.\n\n However, texts can do little to portray what any of this looked like. In the illuminations of Islamic cosmic eschatology, this choice was left to the painters. This exhibition brings together twelve artifacts between about 1375 and 2012, as well as supplementary Quranic verses and Ahadeeth (sayings of the Prophet PBUH).",
    quote: { ar: "اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ", en: "The Hour has drawn near, and the moon has split.", cite: "Quran 54:1" }
  },

  /* ═════════════ 3b. Who's who ═════════════
     Context on each figure, shown on the page of every object that lists it
     in its  who: [...]  line. Edit a figure here once and every page updates. */
  figures: {
    dajjal: {
      q: "Who is the Dajjal?",
      text: "The Dajjal (the deceiver), also called Masih ad Dajjal (the false messiah), is a man who will appear before the Day of Judgment and claim to be God. The ḥadith describe him as blind in one eye with *Kaafir* (unbeliever) written between his eyes. The believers are warned that he will perform wonders, such as commanding the sky to rain, in order to lead people away from their faith. He will travel the earth for forty days but will not be able to enter Mecca or Medina. In the end, Jesus (Isa) will return and kill him at the gate of Lud (modern Lod). The Quran does not name him, but the Prophet (PBUH) sought refuge in God from his trial (*fitna*) in his prayers.",
      sources: ["Muslim 2937", "al-Bukhari 832; 1881; 7131"]
    },
    gogmagog: {
      q: "Who are Gog and Magog?",
      text: "Gog and Magog (Yajuj and Majuj) are two vast peoples that the Quran describes as spreading corruption on the earth, until a righteous ruler, Dhul-Qarnayn, sealed them behind a wall of iron and copper (18:94–97). Many classical commentators described them as descendants of Noah's son Japheth, and they also appear in the Bible (Ezekiel 38–39; Revelation 20:8). Their release is one of the major signs of the Hour (21:96). According to Muslim 2937, they will pour out after Jesus kills the Dajjal, drinking Lake Tiberias dry and destroying whatever they reach. Believing they have conquered the earth, they will even shoot their arrows at the sky to attack the heavens out of ego, until God destroys them all at once.",
      sources: ["Quran 18:94–98; 21:96", "Muslim 2937"]
    },
    beast: {
      q: "What is the Beast of the Earth?",
      text: "The Beast of the Earth (*Dabbat al-Ard*) is a creature that God will bring out of the earth near the end of time to speak to the people who did not believe in His signs (Quran 27:82). The Prophet (PBUH) listed it among the ten major signs that will come before the Hour, alongside the Dajjal and Gog and Magog (Muslim 2901), and Muslim 2941 places it among the very first of these signs to appear. A weaker report adds that it will carry the staff of Moses and the seal of Solomon, and mark the faces of believers and unbelievers so that the two can be told apart (al-Tirmidhi 3187).",
      sources: ["Quran 27:82", "Muslim 2901; 2941", "al-Tirmidhi 3187"]
    },
    dhulqarnayn: {
      q: "Who is Dhul-Qarnayn?",
      text: "Dhul-Qarnayn (the one with two horns) is a righteous ruler in the Quran whom God gave power over the earth (18:83–98). He travels to where the sun sets and to where it rises, and on his last journey a people ask him to protect them from Gog and Magog. He builds a wall of iron sealed with molten copper, but warns that it will crumble when the promise of God comes. Many Muslim and Persian authors identified him with Alexander the Great, known in Persian as Iskandar, although his identity has always been debated.",
      sources: ["Quran 18:83–98"]
    },
    jesus: {
      q: "What role does Jesus play at the end of time?",
      text: "In Islam, Jesus (Isa) is a prophet and the Messiah, who was not killed on the cross but raised up to God (Quran 4:157–158). The ḥadith describe how he will descend near a white minaret east of Damascus, with his hands resting on the wings of two angels. He will then pursue the Dajjal and kill him at the gate of Lud (Muslim 2937). After this, he will rule as a just judge, break the cross and kill the swine (al-Bukhari 2222).",
      sources: ["Quran 4:157–158", "Muslim 2937", "al-Bukhari 2222"]
    },
    mahdi: {
      q: "Who is the Mahdi?",
      text: "The Mahdi (the rightly guided one) is a man from the family of the Prophet (PBUH), descended from his daughter Fatima, who will appear before the end of time and fill the earth with justice as it had been filled with oppression (Abu Dawud 4282–4284). He is not named in the Quran or in the collections of al-Bukhari and Muslim. Sunni Muslims generally expect a leader who has yet to appear, while Twelver Shia Muslims identify him with their twelfth Imam, Muhammad ibn al-Hasan, who they believe has been hidden from view since 874.",
      sources: ["Abu Dawud 4282–4284"]
    },
    israfil: {
      q: "Who is Israfil?",
      text: "Israfil is the archangel who will blow the trumpet (*al-Sur*) to announce the end of the world. The Quran describes two blasts: at the first, everyone in the heavens and on earth will pass away, except whom God wills, and at the second, they will all rise again (39:68). The Quran does not name the angel of the trumpet, but later tradition identifies him as Israfil. According to al-Tirmidhi 2431, he has already put the horn to his lips and is waiting for the order to blow.",
      sources: ["Quran 39:68", "al-Tirmidhi 2431"]
    },
    azrail: {
      q: "Who is Azrail?",
      text: "Azrail is the Angel of Death, who takes the soul of every living being when its time comes. The Quran calls him only *malak al-mawt* (the Angel of Death) and says that he has been put in charge of human souls (32:11). The name Azrail (also Azrael) comes from later tradition. Ottoman texts such as the *Ahval-i Kiyamet* describe him taking every soul at the end of time, and then being ordered to take his own.",
      sources: ["Quran 32:11", "Arpacıoğlu and Aksay (2022), 215"]
    }
  },

  /* ═════════════ 4. Rooms ═════════════
     ask   = the short line shown on the room's wall and on the entrance route
     claim = what the room showed, listed only at the exit */
  rooms: [
    /* ───────────────────────── I ───────────────────────── */
    {
      id: "istanbul", n: "I", name: "Istanbul, Near the Year 1000", ar: "آخر الزمان", gloss: "akhir al-zaman (the end of time)",
      ask: "Ottoman Istanbul, as the Islamic year 1000 approached",
      claim: "Ottoman painters set the signs of the Hour among the soldiers, clothing and walls of their own city",
      color: "#E9E1D3", dark: false, accent: "#2E5468",
      sources: ["Gruber, “Signs of the Hour” (2014)", "Arpacıoğlu and Aksay (2022)", "Yaman (2012)"],
      text: "October 1591 marked the start of the Islamic year 1000 AH (After Hijrah) and carried with it an increased expectation of the end of time. Christiane Gruber links the illustrated Ottoman copies of the *Ahval-i Kiyamet* (Conditions of the Resurrection) to these surrounding expectations.\n\nHowever, the depictions made in these times were often based on the ḥadith and Quranic verses, which seldom carried specific details.",
      quote: { ar: "وَإِذَا وَقَعَ الْقَوْلُ عَلَيْهِمْ أَخْرَجْنَا لَهُمْ دَابَّةً مِّنَ الْأَرْضِ تُكَلِّمُهُمْ", en: "When the word falls upon them, We will bring out for them a beast from the earth that will speak to them.", cite: "Quran 27:82" },
      objects: [
        { id: "dajjal-text", who: ["dajjal"], stratum: "text", title: "“A young man with tightly curled hair”",
          source: "Sahih Muslim 2937a", narrator: "al-Nawwas ibn Sam'an", compiler: "Muslim ibn al-Hajjaj (d. 875)",
          ar: "إِنَّهُ شَابٌّ قَطَطٌ عَيْنُهُ طَافِئَةٌ",
          en: "He is a young man with tightly curled hair and a blind eye. He comes to a people and calls them, and they believe in him. He commands the sky, and it rains, and the earth, and it grows crops.",
          more: "Later in the same report, Gog and Magog will be released, and the first of them will drink Lake Tiberias dry." },
        { id: "dajjal-wall", who: ["dajjal"], stratum: "page", img: "img/ahval-dajjal-wall.jpg",
          title: "The Dajjal at the wall of Medina", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Ahval-i Kiyamet (Conditions of the Resurrection)", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 11b", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.8. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 218–19", "al-Bukhari 1881"],
          label: "The Dajjal looms over the wall of Medina with one enormous eye, standing far larger than anyone else on the page. His followers crowd behind him in tall caps, while the Companions of the Prophet (PBUH) stand inside the wall with drawn swords. One Companion raises an open hand toward him, and another puts a finger to his lips, a gesture of astonishment in Persian and Ottoman painting. According to the ḥadith, angels will guard the passes into Medina (al-Bukhari 1881)." },
        { id: "dajjal-battle", who: ["dajjal"], stratum: "page", img: "img/ahval-dajjal-battle.jpg",
          title: "The Dajjal fights Sultan Ahmad", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Ahval-i Kiyamet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 15b", bw: true,
          repro: "Black-and-white reproduction after Arpacıoğlu and Aksay (2022), fig. G.9. The original is painted.",
          sources: ["Arpacıoğlu and Aksay (2022), 219–20"],
          label: "The Dajjal rides at the center of the page in a broad dark hat, one hand raised, beside a long-eared donkey. Swordsmen with curved blades fight around him, while two more men look over the ridge. The Ottoman text sets this scene at Jerusalem, where the Dajjal will fight a Muslim commander, Sultan Ahmad, for a day and a night until Jesus is sent." },
        { id: "yajuj-ahval", who: ["gogmagog"], stratum: "page", img: "img/ahval-yajuj.jpg",
          title: "Gog and Magog, released", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Ahval-i Kiyamet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 18b",
          sources: ["Arpacıoğlu and Aksay (2022), 220–21", "Muslim 2937"],
          label: "Gog and Magog fill this page as pale figures covered in long hair, who eat, haul a pink slab of rock, grip a palm tree and draw a bow against a pale blue ground. One of them lies wrapped in an enormous ear, as the Ottoman text describes them sleeping on one ear and covering themselves with the other. In Muslim 2937, they will drink Lake Tiberias dry and shoot their arrows at the sky. The caption beneath the painting reads *Yecuc ve Mecuc Yafes oğlanlarıdur* (Gog and Magog are the sons of Japheth)." },
        { id: "dabba-text", who: ["beast"], stratum: "text", title: "“The seal of Solomon and the staff of Moses”",
          source: "Jami al-Tirmidhi 3187; see Ibn Majah 4066", narrator: "Abu Hurayra", compiler: "al-Tirmidhi (d. 892)",
          ar: "تَخْرُجُ الدَّابَّةُ وَمَعَهَا خَاتَمُ سُلَيْمَانَ بْنِ دَاوُدَ وَعَصَا مُوسَى بْنِ عِمْرَانَ عَلَيْهِمَا السَّلاَمُ فَتَجْلُو وَجْهَ الْمُؤْمِنِ بِالْعَصَا وَ تَخْطِمُ أَنْفَ الْكَافِرِ بِالْخَاتَمِ",
          en: "The Beast will come out carrying the seal of Solomon and the staff of Moses. It will make the believer's face shine, and it will stamp the unbeliever's nose with the seal.",
          more: "Al-Tirmidhi graded this report *hasan* (good), although later scholars, such as the editors of the Darussalam edition, judge it *da'if* (weak)." },
        { id: "dabba-ahval", who: ["beast"], stratum: "page", img: "img/ahval-dabba.jpg",
          title: "The Beast of the Earth emerges", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Ahval-i Kiyamet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 20a",
          sources: ["Arpacıoğlu and Aksay (2022), 221–22", "Quran 27:82"],
          label: "The Beast of the Earth climbs out of a hillside with a pale human face, a gold crescent-shaped horn, a white body speckled with small flowers, and red and green wings. In one human hand it holds a thin staff across its body, while its legs end in hooves. Five men in white turbans with red and green caps watch from the hilltop: one points, one holds a finger to his lips, and one rests his chin on his hand. The Quran (27:82) says only that a beast will come out of the earth and speak to the people. The Ottoman caption above the painting, however, appears to describe its body as like a bird's and its feet as like a lion's." },
        { id: "dabba-miftah", who: ["beast"], stratum: "page", img: "img/dabba-miftah.jpg",
          title: "The Beast of the Earth as an emblem", maker: "Ottoman painter",
          book: "Tercüme-i Miftah-ı Cifrü'l-Cami (Key to the Comprehensive Divination)", place: "Istanbul",
          textDate: "text composed 15th century; translated 1597–98", date: "after 1597",
          medium: "Opaque pigments and gold on paper", collection: "İstanbul Üniversitesi Kütüphanesi, TY 6624, fol. 121b (detail)",
          sources: ["Yaman, “Osmanlı Resim Sanatında Dâbbetü'l-Arz” (2012), 41–57", "al-Tirmidhi 3187"],
          label: "This Beast faces the viewer like an emblem, set against a lavender ground scattered with flowers. It has a crowned human head, wings of red, yellow and blue, a feathered chest, gold bracelets and anklets, and the paws of a lion. In one hand it holds a thin staff, the staff of Moses that al-Tirmidhi 3187 says the Beast will carry. The book is a Turkish translation, completed in 1597–98, of al-Bistami's *Key to the Comprehensive Divination*, a work that reads the future through letters." }
      ],
      pairs: [{ title: "The Beast across books", a: "dabba-ahval", b: "dabba-miftah",
        sources: ["Arpacıoğlu and Aksay (2022)", "Yaman (2012)", "Quran 27:82", "al-Tirmidhi 3187"],
        text: "Two Istanbul painters working in the same years portrayed the same creature in very different ways. The *Ahval* painter told it as an event, in which the Beast climbs out of a hill while men in turbans point and stare. In contrast, the *Miftah* painter, illustrating a book that reads the future through letters, made it a frontal, jeweled emblem with nobody watching. The first shows the sign arriving among the painter's neighbors, while the second presents it as a sign to be cautious of.",
        table: { cols: ["What the texts say", "Ahval-i Kiyamet, fol. 20a", "Miftah, fol. 121b"], rows: [["Its body", "Not described (Quran 27:82)", "A white body speckled with small flowers, red and green wings, a pale human face, a gold horn and hooves", "A crowned human head, red, yellow and blue wings, and lion's paws"], ["What it carries", "The staff of Moses and the seal of Solomon (al-Tirmidhi 3187, a weak report)", "A thin staff, held in a human hand", "The staff, held in a human hand with gold bracelets"], ["Who it speaks to", "The people (Quran 27:82)", "Five men in Ottoman turbans on the hilltop", "No one; it faces the viewer"], ["Where it appears", "Out of the earth", "Climbing out of a hillside", "On a lavender ground scattered with flowers"]] } }]
    },

    /* ───────────────────────── II ───────────────────────── */
    {
      id: "court", n: "II", name: "The End at Court", ar: "يُوَاطِئُ اسْمُهُ اسْمِي", gloss: "“His name will match my name”",
      ask: "Safavid Iran, Qutb Shahi Golconda and Ottoman Istanbul, ca. 1550–1630",
      claim: "Each court painted the End in its own image, down to the face of the Mahdi",
      color: "#E9E1D3", dark: false, accent: "#8A3B32",
      sources: ["Farhad and Bağcı, *Falnama* (2009)", "Khalili Collection, MSS 979, record", "Chester Beatty Library, CBL T 414 and Per 395.1, records", "Gruber, “Signs of the Hour” (2014), 49"],
      text: "The books in this room were made for rival courts that each claimed religious authority. After 1501, the Safavid shahs of Iran made Twelver Shia Islam the faith of their state and presented themselves as ruling on behalf of the hidden twelfth Imam, while the Sunni Ottoman sultans fought them for much of the sixteenth century. In the Deccan, in southern India, the Qutb Shahi sultans of Golconda were also Shia and kept close ties with Iran, as the Mughal emperors pressed in on them from the north.\n\nIn the decades around the Islamic year 1000 (1591–92), these courts commissioned *falnamas* (books of omens), which a reader opened at random to find a painting and a prediction about his own future. In a world where rival rulers each wished to be seen as rightly guided, the figure of the Mahdi also carried political weight.",
      quote: { ar: "يُوَاطِئُ اسْمُهُ اسْمِي وَاسْمُ أَبِيهِ اسْمَ أَبِي", en: "His name will match my name, and his father's name my father's.", cite: "Abu Dawud 4282" },
      objects: [
        { id: "wall-text", who: ["dhulqarnayn", "gogmagog"], stratum: "text", title: "“Bring me blocks of iron”",
          source: "Quran 18:96", narrator: "", compiler: "Scripture, 7th century",
          ar: "ءَاتُونِى زُبَرَ ٱلْحَدِيدِ ۖ حَتَّىٰٓ إِذَا سَاوَىٰ بَيْنَ ٱلصَّدَفَيْنِ قَالَ ٱنفُخُوا۟ ۖ حَتَّىٰٓ إِذَا جَعَلَهُۥ نَارًا قَالَ ءَاتُونِىٓ أُفْرِغْ عَلَيْهِ قِطْرًا",
          en: "“Bring me blocks of iron.” When he had filled the gap between the two mountainsides, he said, “Blow,” and when he had made it glow like fire, he said, “Bring me molten copper to pour over it.”" },
       
          { id: "yajuj-falnama", who: ["dhulqarnayn", "gogmagog"], stratum: "page", img: "img/iskandar-wall-falnama.jpg",
          title: "Iskandar oversees the building of the wall", maker: "Safavid court painter",
          book: "Dispersed Falnama (Book of Omens)", place: "Iran, probably for Shah Tahmasp", date: "ca. 1550–60",
          medium: "Opaque watercolor, ink and gold on paper", collection: "Chester Beatty Library, Dublin, Per 395.1",
          sources: ["Chester Beatty Library, Per 395.1, collection record", "Farhad and Bağcı, *Falnama* (2009)", "Quran 18:95–96"],
          label: "Iskandar sits under a canopy dressed as a shah, turning toward two men in flaming halos who are identified as the prophets Khidr and Ilyas. Courtiers stand at the right with their hands on their chests. Below them, spotted and horned *divs* in gold collars haul and lay blocks beside laborers in turbans. In the Quran (18:95–96), the wall is made of iron and sealed with molten copper." },
        
          { id: "isa-falnama", who: ["jesus", "dajjal", "mahdi"], stratum: "page", img: "img/isa-falnama-deccan.jpg",
          title: "Jesus (Isa) kills the Dajjal, watched by the Imam Mahdi", maker: "Deccan court painter, probably Golconda",
          book: "Falnama (Book of Divination)", place: "India, the Deccan, for the Qutb Shahi court", date: "ca. 1610–30",
          medium: "Ink, opaque watercolor, gold and silver on paper", collection: "Nasser D. Khalili Collection of Islamic Art, London, MSS 979, fol. 4b",
          sources: ["Nasser D. Khalili Collection, MSS 979, collection record (fol. 4b)", "Muslim 2897", "Muslim 2937"],
          label: "Jesus (Isa), his head wrapped in flames, drives his lance into the Dajjal, who kneels with one arm thrown up. The Dajjal wears a black robe with gold buttons, a white turban with a jeweled ornament and a sword in a gold scabbard, dressed in the manner of a Deccani nobleman. Onlookers fill the city wall and the hill above it, where a veiled figure with a flaming halo watches the scene. The heading of the book itself names this figure as the Imam Mahdi. In Muslim 2897, God will kill the Dajjal by the hand of Isa (Jesus), who will show the people his blood on his lance." },
        
          { id: "mahdi-text", who: ["mahdi"], stratum: "text", title: "“A man from my house”",
          source: "Sunan Abi Dawud 4282; see al-Tirmidhi 2230", narrator: "Abdullah ibn Masud", compiler: "Abu Dawud al-Sijistani (d. 889)",
          ar: "لَوْ لَمْ يَبْقَ مِنَ الدُّنْيَا إِلاَّ يَوْمٌ لَطَوَّلَ اللَّهُ ذَلِكَ الْيَوْمَ حَتَّى يَبْعَثَ فِيهِ رَجُلاً مِنِّي مِنْ أَهْلِ بَيْتِي يُوَاطِئُ اسْمُهُ اسْمِي وَاسْمُ أَبِيهِ اسْمَ أَبِي ",
          en: "If only one day of this world remained, God would lengthen that day until He sent a man from me, from the people of my house, whose name matches my name and whose father's name matches my father's.",
          more: "Other versions add that he will fill the earth with justice, just as it had been filled with oppression." },
        
          { id: "mahdi-zubdat", who: ["mahdi"], stratum: "page", img: "img/mahdi-zubdat.jpg",
          title: "Imam Muhammad al-Mahdi", maker: "Ottoman court workshop; text by Seyyid Lokman",
          book: "Zubdat al-Tavarikh (Cream of Histories)", place: "Istanbul", date: "late 16th century",
          medium: "Opaque pigments and gold on paper", collection: "Chester Beatty Library, Dublin, CBL T 414, fol. 129r (detail)",
          sources: ["Chester Beatty Library, CBL T 414, collection record", "Gruber, “Signs of the Hour” (2014), 49", "Abu Dawud 4282"],
          label: "The Mahdi sits cross-legged in a green turban and a blue robe, holding a red book in one hand and the other palm up, as if he is speaking. An inscription in a gold roundel identifies him by name as Imam Muhammad al-Mahdi. Abu Dawud 4282 promises a man from the family of the Prophet (PBUH) whose name will match his, and the green turban marks this descent. The book is the *Zubdat al-Tavarikh*, Seyyid Lokman's history of the world for the Ottoman court, laid out as a family tree from Adam to the sultans." }
      ],
      pairs: [{ title: "Whose Mahdi?", a: "isa-falnama", b: "mahdi-zubdat",
        sources: ["Khalili Collection, MSS 979, record", "Gruber, “Signs of the Hour” (2014), 49"],
        text: "Both books were made for royal courts within a few decades of each other. At Golconda, where the Qutb Shahi rulers were Shia, the Mahdi stands beside Jesus at the end of time, with his face veiled and his head in flames. In contrast, the Ottoman *Zubdat* seats him among the descendants of the Prophet (PBUH) as a calm scholar holding a book. Its roundel, however, names him in the way that Twelver Shias name their twelfth Imam. In this way, each court found a place for the Mahdi within the story it wanted to tell.",
        table: { cols: ["Deccan Falnama", "Zubdat al-Tavarikh"], rows: [["Court", "Golconda (Shia)", "Istanbul (Sunni)"], ["The Mahdi", "Veiled, haloed, watching from a hill", "Seated, holding a book"], ["Where he belongs", "At the end of time, beside Jesus", "In a line of descent from the Prophet"]] } }]
    },

    /* ───────────────────────── III ───────────────────────── */
    {
      id: "last", n: "III", name: "The Last Day", ar: "يَوْمُ الْقِيَامَةِ", gloss: "yawm al-qiyamah (the Day of Resurrection)",
      ask: "Mamluk Egypt and Syria around 1400, Ottoman Istanbul around 1600",
      claim: "Each painter dressed the angels of the last day in the finery of his own time and place",
      color: "#E9E1D3", dark: false, accent: "#A07A33",
      sources: ["Arpacıoğlu and Aksay (2022), 213–15", "Quran 39:68", "The Metropolitan Museum of Art, “The Archangel Israfil”"],
      text: "The angels in this room come from two worlds roughly two centuries apart. Around 1400, Egypt and Syria were ruled by the Mamluks, a regime of soldiers of slave origin based in Cairo, who were mostly Turkic and, by 1400, largely Circassian from the Caucasus. One of the most widely copied books of the period was al-Qazwini's *Aja'ib al-Makhluqat* (Wonders of Creation), a thirteenth-century encyclopedia that placed angels alongside the stars, animals and plants as part of an ordered creation.\n\nIn 1516–17, the Ottoman sultan Selim I conquered the Mamluks and brought Cairo, Mecca and Medina under Ottoman rule. By the late sixteenth century, books about the Last Day were being written and illustrated in Turkish for readers in Istanbul. One of these was the *Ahval-i Kiyamet*, which retold a thirteenth-century Turkish poem by Şeyyad Hamza.",
      quote: { ar: "وَنُفِخَ فِي الصُّورِ فَصَعِقَ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ إِلَّا مَن شَاءَ اللَّهُ", en: "The Trumpet will be blown and all those in the heavens and all those on the earth will fall dead, except those Allah wills ˹to spare˺.", cite: "Quran 39:68" },
      objects: [
        { id: "israfil-text", who: ["israfil"], stratum: "text", trNote: "Translation: Mustafa Khattab, The Clear Quran.", title: "“The trumpet will be blown”",
          source: "Quran 39:68; al-Tirmidhi 2431", narrator: "", compiler: "Scripture, 7th century; al-Tirmidhi (d. 892)",
          ar: "وَنُفِخَ فِى ٱلصُّورِ فَصَعِقَ مَن فِى ٱلسَّمَـٰوَٰتِ وَمَن فِى ٱلْأَرْضِ إِلَّا مَن شَآءَ ٱللَّهُ ۖ ثُمَّ نُفِخَ فِيهِ أُخْرَىٰ فَإِذَا هُمْ قِيَامٌ يَنظُرُونَ ",
          en: "The Trumpet will be blown and all those in the heavens and all those on the earth will fall dead, except those Allah wills ˹to spare˺. Then it will be blown again and they will rise up at once, looking on ˹in anticipation˺.",
          more: "In al-Tirmidhi 2431, the Prophet (PBUH) asks how he can be at ease when the owner of the horn has already put it to his mouth and is listening for the order to blow." },
        
          { id: "israfil-qazwini", who: ["israfil"], stratum: "page", img: "img/israfil-qazwini-mamluk.jpg",
          title: "The archangel Israfil", maker: "Mamluk painter; text of al-Qazwini",
          book: "Aja'ib al-Makhluqat (Wonders of Creation)", place: "Egypt or Syria",
          textDate: "text composed 13th century", date: "late 14th–early 15th century",
          medium: "Opaque watercolor and ink on paper", collection: "British Museum, London, 1963,0420,0.1",
          sources: ["The Metropolitan Museum of Art, “The Archangel Israfil,” loan record (lent by the Trustees of the British Museum)", "British Museum, 1963,0420,0.1"],
          label: "The angel blows a long horn with both hands, wearing a white turban, a gold earring and a red tunic tied with a pink sash. He stands on a curling blue cloud, a motif that painters in the Mamluk lands adopted from Chinese art, and the tip of his horn crosses the border of the picture. The page comes from al-Qazwini's *Wonders of Creation*, a thirteenth-century survey of the heavens and the earth, copied here in Egypt or Syria. The line of text beneath his feet begins the next entry, which is on the angel Gabriel." },
        
          { id: "israfil-ahval", who: ["israfil"], stratum: "page", img: "img/ahval-israfil.jpg", feature: true,
          title: "Israfil with the trumpet", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Ahval-i Kiyamet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 22a",
          sources: ["Arpacıoğlu and Aksay (2022), 213–14", "Quran 39:68"],
          label: "Israfil, crowned and winged, holds a long gold trumpet to his mouth with both hands. He wears a red-orange robe over turquoise sleeves, with a gold sash and pink and red wings, and stands between dark trees on a gold ground. The tube folds back on itself and then splits into four branches ending in four bells, which run out of the picture and into the margin. The Ottoman text gives importance to the trumpet's four branches: one beneath the Throne of God, one beneath the seven earths, one in the west and one in the east. The Quran names the trumpet but does not describe it." },
        
          { id: "azrail-ahval", who: ["azrail"], stratum: "page", img: "img/ahval-azrail.jpg", dim: true,
          title: "The Angel of Death takes his own soul", maker: "Ottoman painter, manner of Nakkaş Hasan",
          book: "Ahval-i Kiyamet", place: "Istanbul",
          textDate: "text after a 13th-century poem by Şeyyad Hamza", date: "late 16th–early 17th century",
          medium: "Opaque pigments and gold on paper", collection: "Süleymaniye Library, Istanbul, Hafid Efendi 139, fol. 23b",
          sources: ["Arpacıoğlu and Aksay (2022), 215"],
          label: "Azrail stands alone, crowned like Israfil, in a dark red kaftan patterned with gold flowers over green sleeves, with a long knotted sash and wings of white, red and blue. He raises his left hand and points one finger at the corner of his eye. According to the Ottoman text, as Arpacıoğlu and Aksay summarize it, he will be ordered to take his own soul once every other soul has been taken. He then lies down and puts a finger into his eye. In the painting, however, he is still standing." }
      ],
      pairs: [{ title: "One angel, two empires", a: "israfil-qazwini", b: "israfil-ahval",
        sources: ["The Metropolitan Museum of Art, “The Archangel Israfil”", "Arpacıoğlu and Aksay (2022), 213–14"],
        text: "These two angels of the trumpet were painted about two centuries apart, in different empires. The Mamluk painter gave Israfil a white turban, an earring, a red tunic and a Chinese-style cloud to stand on. In contrast, the Ottoman painter gave him a crown, a red-orange robe and a trumpet with four bells. In both cases, the painter dressed the angel of the last day like the most important figures he knew. Israfil was also portrayed in both with his trumpet out of the page, conveying the cosmic scale of his trumpet and the idea that he will shatter the world order when it is blown.",
        table: { cols: ["Qazwini, Egypt or Syria", "Ahval, Istanbul"], rows: [["Date", "Late 14th–early 15th century", "Late 16th–early 17th century"], ["Headdress", "White turban with a tassel", "Crown"], ["Clothes", "Red tunic, green robe, pink sash", "Red-orange robe, turquoise sleeves, gold sash"], ["Instrument", "One straight horn", "A folded trumpet with four bells"]] } }]
    },

    /* ───────────────────────── Coda ───────────────────────── */
    {
      id: "online", n: "Coda", name: "Online, 2012", ar: "الدجال", gloss: "al-Dajjal",
      ask: "Social media in the years after the Arab uprisings",
      claim: "The 2012 image does what the painters did, using the symbols of its own moment",
      color: "#E9E1D3", dark: false, accent: "#4F5B66",
      note: "This room shows an image that uses an antisemitic symbol. The label identifies the symbol without repeating its claims.",
      sources: ["Damir-Geilsdorf and Franke (2015), 411–16", "Muslim 2933", "Cuciniello, “The Dajjāl” (2022), 127"],
      text: "By 2012, apocalyptic ideas were spreading around the world through social media. The Arab uprisings of 2011 and the outbreak of war in Syria, a land that the ḥadith tie closely to the end of time, led many writers and online audiences to read current events as signs of the Hour. In the same year, a widely publicized prediction that the world would end on December 21, 2012, circulated alongside older conspiracy theories about secret societies controlling world events.\n\nSabine Damir-Geilsdorf and Lisa Franke, writing on popular Arabic books and websites about the signs of the Hour, describe this as a rereading of the signs as present-day events. Images like the one in this room were shared, reposted and remixed with little record of who made them, so they speak for their makers rather than for Muslim apocalyptic thought as a whole.",
      quote: { ar: "مَكْتُوبٌ بَيْنَ عَيْنَيْهِ كَافِرٌ", en: "Between his eyes is written *Kaafir*.", cite: "Muslim 2933" },
      objects: [
       
        { id: "kafir-text", who: ["dajjal"], stratum: "text", trNote: "Translation: Muhsin Khan, via sunnah.com.", title: "“The one-eyed liar”",
          source: "Sahih al-Bukhari 7131; see Muslim 2933c", narrator: "Anas ibn Malik", compiler: "Muhammad al-Bukhari (d. 870)",
          ar: " مَا بُعِثَ نَبِيٌّ إِلاَّ أَنْذَرَ أُمَّتَهُ الأَعْوَرَ الْكَذَّابَ، أَلاَ إِنَّهُ أَعْوَرُ، وَإِنَّ رَبَّكُمْ لَيْسَ بِأَعْوَرَ، وَإِنَّ بَيْنَ عَيْنَيْهِ مَكْتُوبٌ كَافِرٌ",
          en: "No prophet was sent but that he warned his followers against the one-eyed liar (Ad-Dajjal). Beware! He is blind in one eye, and your Lord is not so, and there will be written between his (Ad-Dajjal's) eyes (the word) Kafir (i.e., disbeliever).",
          more: "In Muslim 2933c, the Prophet (PBUH) spells the word out, k-f-r, and says that every Muslim will be able to read it." },
       
          { id: "dajjal-digital", who: ["dajjal"], stratum: "screen", img: "img/dajjal-digital-2012.jpg",
          title: "“The False Messiah”", maker: "Unidentified digital artist, signed “…Studio ©2012”",
          book: "Social-media repost", place: "Online", date: "2012",
          medium: "Digital image", collection: "Source unknown; repost watermark “Sensi Media”",
          sources: ["Damir-Geilsdorf and Franke (2015), 414–16", "Muslim 2933", "Cuciniello, “The Dajjāl” (2022), 127"],
          label: "The face is framed in a white hood, with long hair and a beard that recall Western pictures of Christ, the messiah whom the Dajjal will imitate. The right eye is stitched shut and *Kaafir* is written across the forehead, as described in the ḥadith. Stitches also cross the forehead and the neck, while studs pierce the nose and lips. Around the head are the number 666 (Revelation 13:18), an eye in a triangle and four pyramids, and what appears to be a six-pointed star hangs from one ear." }
      ],
      pairs: [{ title: "The Dajjal across time", a: "dajjal-wall", b: "dajjal-digital",
        sources: ["Arpacıoğlu and Aksay (2022), 218–19", "Muslim 2933"],
        text: "Both pictures identify the Dajjal by the single eye described in the ḥadith. Around 1600, an Ottoman painter placed him outside Medina among swordsmen and men in turbans. In 2012, an unknown artist instead placed him in a field of numbers and symbols taken from Christian prophecy and conspiracy theories. In both cases, everything surrounding that eye came from the artist's own present.",
        table: { cols: ["Ahval, fol. 11b", "Online, 2012"], rows: [["Setting", "Medina, in the Prophet's lifetime", "No place; a field of symbols"], ["Around him", "Swords, turbans, a brick wall", "666, pyramids, an eye in a triangle"], ["From the ḥadith", "One eye", "A blind eye and *Kaafir*"]] } }]
    }
  ],

  /* ═════════════ 5. Reference pages, shown only inside a comparison ═════════════ */
  refs: [],

  /* ═════════════ 6. Exit: the argument, stated once ═════════════ */
  exit: {
    title: "The End, in the present",
    thesis: "When picturing the end of the world, artists set it in their own world, so Islamic eschatology, as these images show it, is a way of seeing the present as much as a story about the future.",
    text: "The Quran and the ḥadith gave every artist in this exhibition the same few figures and signs. However, the world surrounding these figures changes from one artifact to the next. Whether it's a Mamluk angel standing on a Chinese cloud or the Dajjal wearing the symbols of internet conspiracy theories, it's clear that these artworks carry the interpretation of their artists.\n\nNone of these artifacts envision the end of the world in a distant future. Rather, each one brings it close, to a world that viewers knew, asking them to look for its signs there.",
    yourTurn: "Find a picture of the end of the world made in your own lifetime, whether in a film, a poster or a social media feed. Which parts of it come from scripture, and which come from the moment in which it was made?"
  },

  /* ═════════════ 7. Credits (the bibliography is in the reflection paper) ═════════════ */
  bibliography: [],   // the full works cited is in the reflection paper

  credits: [
    "Images reproduced for study from the holding collections named on each label: British Museum, London; Chester Beatty Library, Dublin; Nasser D. Khalili Collection of Islamic Art; Süleymaniye Library, Istanbul (fols. 11b and 15b via Arpacıoğlu and Aksay 2022; fol. 22a via İstanbul Tarihi, istanbultarihi.ist); İstanbul Üniversitesi Kütüphanesi.",
    "Quran 39:68 follows Mustafa Khattab, *The Clear Quran*, and al-Bukhari 7131 follows Muhsin Khan's translation on sunnah.com; the other Quran and ḥadith translations are the curator's working renderings. Summaries of the Ottoman text follow Arpacıoğlu and Aksay, and ḥadith are numbered as on sunnah.com.",
    "The 2012 image is reproduced as evidence of its circulation, and its artist is unidentified."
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
    keyWall: "Each room represents one place and time: Ottoman Istanbul, the courts of Iran, the Deccan and Istanbul, the angels of the last day in Mamluk and Ottoman dress, and the internet in 2012. As you walk, look closely at the clothing, the buildings and the people watching.",
    argumentIntro: "The route",

    /* Room walls */
    clickRoom: "Click to read the room text",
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
    clickExit: "Click to read the closing text",
    readStatement: "Read the curatorial statement",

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
