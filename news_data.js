const NEWS_DB = [
    {
        country: "RO",
        date: "14 decembrie 2026",
        content: "Postul de radio <b>Europa FM</b> a început să emită la Zărnești (jud. Brașov) pe frecvența <span class=\"freq-style\">88,2 MHz</span> și la Făget (jud. Timiș) pe frecvența <span class=\"freq-style\">100,9 MHz</span>. Frecvența de la Făget (5 kW, amplasament Coșevița) a fost câștigată la <a href=\"https://cna.ro/IMG/pdf/Anexa_la_Decizia_489-21.05.2025_concurs_radio.pdf\" target=\"_blank\" class=\"highlight\">concursul CNA din 2025</a>."
    },
    {
        country: "RO",
        date: "13 decembrie 2026",
        content: "Rețeaua <b>Virgin Radio România</b> începe să-și schimbe RDS-ul înainte de rebranding: conform <a href=\"https://forum.softpedia.com/topic/264080-virgin-radio-romania/page__st__10026\" target=\"_blank\" class=\"highlight\">forumului Softpedia</a>, la Suceava (<span class=\"freq-style\">97,1 MHz</span>) PS-ul a rămas gol, iar la Arad, Deva și Brașov (<span class=\"freq-style\">92,5 MHz</span>) RDS-ul a fost scos complet. Constanța și Tulcea afișează încă VIRGIN."
    },
    {
        country: "RO",
        date: "10 decembrie 2026",
        content: "<b>Virgin Radio România</b> renunță la brandul Virgin de la 1 ianuarie 2027, deoarece licența de utilizare a mărcii expiră pe 31 decembrie 2026. Conform <a href=\"https://www.paginademedia.ro/stiri-media/virgin-radio-dispare-din-romania-23045536\" target=\"_blank\" class=\"highlight\">Paginademedia</a>, echipa și programele rămân aceleași. Pe radio21.ro se anunță revenirea numelui <b>Radio 21</b>, cu noua identitate vizuală, schimbare care trebuie aprobată de CNA."
    },
    {
        country: "RO",
        date: "13 noiembrie 2026",
        content: "Postul de radio <b>Ercis FM</b> din Iași (<span class=\"freq-style\">97,4 MHz</span>) a anunțat în emisie că va muta antena pe un nou amplasament, fără a preciza încă data și locația (<a href=\"https://forum.softpedia.com/topic/1198536-ercis-fm-romania/page__st__54\" target=\"_blank\" class=\"highlight\">Softpedia</a>)."
    },
    {
        country: "RO",
        date: "9 noiembrie 2026",
        content: "Postul de radio <a href=\"https://www.paginademedia.ro/stiri-media/euronews-radio-lansare-22978322\" target=\"_blank\" class=\"highlight\">Euronews Radio</a> a început oficial emisia în București, pe frecvența <span class=\"freq-style\">107,3 MHz</span> (frecvență câștigată la concursul CNA din iulie 2025). Studioul este în clădirea bibliotecii Universității Politehnica, iar matinalul \"Dimineața bună\" este prezentat de Nadina Zisu, George Mihalcea și Denisa Cotor."
    },
    {
        country: "MD",
        date: "8 noiembrie 2026",
        content: "Conform unui bandscan postat pe <a href=\"https://forum.frosat.net/index.php?showtopic=12460&view=findpost&p=212413\" target=\"_blank\" class=\"highlight\">forumul Frocus</a> (traseul Chișinău – Peresecina – Orhei – Bălți – Rîșcani), la Bălți nu se mai aud <b>Cultura Divină</b> pe <span class=\"freq-style\">88,5 MHz</span> și <b>Diaspora FM</b> pe <span class=\"freq-style\">97,8 MHz</span> (fără emisie)."
    },
    {
        country: "MD",
        date: "5 noiembrie 2026",
        content: "<a href=\"https://consiliuaudiovizual.md/news/2-posturi-radio-isi-extind-aria-de-emisie-ca-a-acordat-2-frecvente-radio-noi-in-urma-unui-concurs/\" target=\"_blank\" class=\"highlight\">Consiliul Audiovizualului</a> a acordat 2 din cele 23 de frecvențe scoase la concurs: <b>Radio Moldova Muzical</b> – <span class=\"freq-style\">96,1 MHz</span> Bălți (a concurat cu postul nou \"Rekord Nord\") și <b>Radio Dar</b> – <span class=\"freq-style\">105,1 MHz</span> Mingir, r-nul Hîncești (a concurat cu postul nou \"Radio Pro Mingir\"). Pentru celelalte 21 de frecvențe nu au fost depuse dosare."
    },
    {
        country: "MD",
        date: "29 octombrie 2026",
        content: "Postul de radio <b>Cultura Divină</b> a început să emită la Căușeni pe frecvența <span class=\"freq-style\">93,0 MHz</span>. Din septembrie, pe această frecvență se auzea doar o purtătoare nemodulată (<a href=\"https://forum.frosat.net/index.php?showtopic=12460&view=findpost&p=212386\" target=\"_blank\" class=\"highlight\">Frocus</a>)."
    },
    {
        country: "MD",
        date: "9 octombrie 2026",
        content: "<b>Kiss FM</b> Chișinău (<span class=\"freq-style\">100,9 MHz</span>) este bruiat în zona Criuleni – Orheiul Vechi de <b>Dorojnoe Radio</b> de la Voronkovo (Rîbnița, stânga Nistrului), care emite pe aceeași frecvență (<a href=\"https://forum.frosat.net/index.php?showtopic=12460&view=findpost&p=212349\" target=\"_blank\" class=\"highlight\">Frocus</a>)."
    },
    {
        country: "MD",
        date: "6 octombrie 2026",
        content: "<a href=\"https://consiliuaudiovizual.md/news/2-posturi-radio-isi-extind-aria-de-emisie-ca-a-acordat-2-frecvente-radio-noi-in-urma-unui-concurs/\" target=\"_blank\" class=\"highlight\">Consiliul Audiovizualului</a> a scos la concurs 23 de frecvențe radio (dosare până pe 21 octombrie): Căușeni <span class=\"freq-style\">87,8 MHz</span>, Căușeni <span class=\"freq-style\">88,4 MHz</span>, Glodeni <span class=\"freq-style\">89,0 MHz</span>, Larga (r-nul Briceni) <span class=\"freq-style\">89,8 MHz</span>, Dezghingea (UTAG) <span class=\"freq-style\">91,0 MHz</span>, Drochia <span class=\"freq-style\">91,4 MHz</span>, Briceni <span class=\"freq-style\">94,9 MHz</span>, Dondușeni <span class=\"freq-style\">95,8 MHz</span>, Baurci (UTAG) <span class=\"freq-style\">95,9 MHz</span>, Bălți <span class=\"freq-style\">96,1 MHz</span>, Rîșcani <span class=\"freq-style\">97,0 MHz</span>, Taraclia <span class=\"freq-style\">97,5 MHz</span>, Anenii Noi <span class=\"freq-style\">98,1 MHz</span>, Glodeni <span class=\"freq-style\">98,4 MHz</span>, Șoldănești <span class=\"freq-style\">99,1 MHz</span>, Dondușeni <span class=\"freq-style\">99,7 MHz</span>, Lipcani <span class=\"freq-style\">101,7 MHz</span>, Glodeni <span class=\"freq-style\">102,5 MHz</span>, Anenii Noi <span class=\"freq-style\">103,4 MHz</span>, Basarabeasca <span class=\"freq-style\">105,0 MHz</span>, Mingir (r-nul Hîncești) <span class=\"freq-style\">105,1 MHz</span>, Otaci <span class=\"freq-style\">106,3 MHz</span>, Ocnița <span class=\"freq-style\">107,3 MHz</span>."
    },
    {
        country: "RO",
        date: "6 octombrie 2026",
        content: "Postul de radio <b>Hit FM</b> emite în Craiova pe frecvența <span class=\"freq-style\">96,8 MHz</span> (300 W, cu autorizare CNA). În zonă mai are și Horezu pe <span class=\"freq-style\">95,1 MHz</span> (100 W). Din decembrie, Craiova are propriul ID de stație (<a href=\"https://forum.softpedia.com/topic/1236083-hitfm/page__st__198\" target=\"_blank\" class=\"highlight\">Softpedia</a>)."
    },
    {
        country: "MD",
        date: "2 octombrie 2026",
        content: "La Comrat, posturile <b>Radio 7</b> (<span class=\"freq-style\">98,4 MHz</span>) și <b>Radio Noroc</b> (<span class=\"freq-style\">99,5 MHz</span>) emit din nou normal, după ce o perioadă se auzea doar purtătoarea nemodulată (<a href=\"https://forum.frosat.net/index.php?showtopic=12460&view=findpost&p=212341\" target=\"_blank\" class=\"highlight\">Frocus</a>)."
    },
    {
        country: "RO",
        date: "6 iulie 2026",
        content: "Postul de radio \"<b>Radio Someș</b>\" a început să emită în probe la Dorohoi, pe frecvența 93,9 MHz."
    },
    {
        country: "MD",
        date: "30 iunie 2026",
        content: "Postul de radio <b>Radio Moldova</b> a pornit în Cărpineni pe frecvența 96,0 MHz. Postul emite cu RDS [Radio___][Moldova_][96,0_MHz], PI [1201]."
    },
    {
        country: "MD",
        date: "29 iunie 2026",
        content: "La Hîncești, <b>Love Radio</b> pe <span class=\"freq-style\">97,4 MHz</span> emite doar purtătoare nemodulată, iar <b>Radio Noroc</b> pe <span class=\"freq-style\">106,2 MHz</span> nu mai emite (<a href=\"https://forum.frosat.net/index.php?showtopic=12460&view=findpost&p=212151\" target=\"_blank\" class=\"highlight\">Frocus</a>)."
    },
    {
        country: "MD",
        date: "25 iunie 2026",
        content: "Postul de radio <b>Radio Moldova Comrat</b> a început să emită la Baurci (Ceadîr-Lunga), pe frecvența <span class=\"freq-style\">107,5 MHz</span> (<a href=\"https://forum.frosat.net/index.php?showtopic=12460&view=findpost&p=212145\" target=\"_blank\" class=\"highlight\">Frocus</a>)."
    },
    {
        country: "RO",
        date: "9 aprilie 2026",
        content: "CNA a retras pe 7 aprilie licența postului <b>Gold FM</b> pentru neprezentarea dovezii de plată a amenzilor, iar pe 8 aprilie a respins cererea de rediscutare. Pe 9 aprilie, <a href=\"https://www.economica.net/?p=930568\" target=\"_blank\" class=\"highlight\">Curtea de Apel București</a> a suspendat decizia, astfel că Gold FM continuă să emită."
    },
    {
        country: "RO",
        date: "28 martie 2026",
        content: "Postul de radio \"<a href=\"https://suceavaevanghelica.com/2026/01/16/reteaua-rve-a-mai-adaugat-inca-trei-locatii/\" target=\"_blank\">R.Vocea Evangheliei</a>\" a început să emită în Bârlad pe frecvența 103,3 MHz (fosta licență Jurnal FM). Emite cu PI [EFFF], RDS : [__RVE___][song_ID] si RT: rve.ro."
    },
    {
        country: "RO",
        date: "24 martie 2026",
        content: "<a href=\"https://cna.ro/a-ordinea-de-zi-a-sedintelor-de-marti-24-martie-2026-si-miercuri-25-martie-2026-orele-1000-clp636hc2poydof5cofdwhij/\" target=\"_blank\">CNA</a> a aprobat cedările către \"Radio Vocea Evangheliei\" a licențelor \"Jurnal FM\" din Bacău (94,0 MHz), Piatra Neamț (92,0 MHz), Luduș (94,2 MHz), Făgăraș (107,2 MHz) și Sovata (89,2 MHz)."
    },
    {
        country: "RO",
        date: "05 martie 2026",
        content: "Postul de radio <a href=\"https://ercis.ro/actualitate/viata202507.asp?id=202507007\" target=\"_blank\">Ercis FM</a> a început să emită în Iași, pe frecvența 97,4 MHz."
    },
    {
        country: "RO",
        date: "28 februarie 2026",
        content: "Postul de radio \"<a href=\"https://onlineradiobox.com/ro/voceaevangheliei882/\" target=\"_blank\">R.Vocea Evangheliei</a>\" a început să emită în Soveja pe frecvența 88,2 MHz. Postul emite cu RDS [RVE_SVJ_] și PI [EFFF]. Acesta emite pe turnul GSM de lângă Parc Soveja."
    },
    {
        date: "14 ianuarie 2026",
        country: "MD",
        content: "Postul de radio <a href=\"https://www.facebook.com/loveradiomoldova/\" target=\"_blank\" class=\"highlight\">\"Love Radio\"</a> a început să emită în Telenești, pe frecvența <span class=\"freq-style\">94,4 MHz</span> și Hîncești pe frecvența <span class=\"freq-style\">97,4 MHz</span>. Ambele emit cu RDS [LOVE_FM_] și PI [1435]."
    },
    {
        date: "5 ianuarie 2026",
        country: "MD",
        content: "Conform grupului <a href=\"https://www.facebook.com/share/v/1SM4BbS1GE/\" target=\"_blank\" class=\"highlight\">\"MDtvRADIO\"</a>, postul de radio <span class=\"highlight\">\"Radio Moldova\"</span> a început să emită în Iepureni (raionul Cantemir) pe <span class=\"freq-style\">100,2 MHz</span>. Frecvențele <span class=\"freq-style\">91,4 MHz</span> Mingir și <span class=\"freq-style\">96,0 MHz</span> Cărpineni încă nu sunt operaționale."
    },
    {
        date: "1 ianuarie 2026",
        country: "RO",
        content: "Postul de radio <a href=\"https://www.tomorrowland.com/one-world-radio/\" target=\"_blank\" class=\"highlight\">\"One World Radio\"</a> a fost înlocuit cu <a href=\"https://vibefm.ro/\" target=\"_blank\" class=\"highlight\">Vibe FM</a> ce are ca format muzică românească, solicitarea de schimbare a licenței a avut loc pe 16 decembrie 2025."
    },
    {
        date: "23 decembrie 2025",
        country: "MD",
        content: "<a href=\"https://consiliuaudiovizual.md/news/ca-a-dispus-retragerea-a-2-frecvente-radio-pentru-intreruperea-nemotivata-a-activitatii-si-amendarea-diaspora-fm-cu-25-000-de-lei-pentru-nerespectarea-conceptiei-generale-a-servic/\" target=\"_blank\" class=\"highlight\">Consiliul Audiovizual</a> a propus retragerea a două licențe radio, respectiv <span class=\"highlight\">\"Diaspora FM\"</span> din Sîngerei - <span class=\"freq-style\">93,1 MHz</span> (a retransmis postul de radio \"Radio Dar\") și <span class=\"highlight\">\"Radio Noroc\"</span> din Glodeni - <span class=\"freq-style\">102,5 MHz</span>, pe motiv că frecvențele respective nu au funcționat pe parcursul perioadelor de verificare, fapt confirmat și de datele furnizate de <a href=\"https://consiliuaudiovizual.md/wp-content/uploads/2025/12/Rezultatele-controlului-pe-%E2%80%9EDiaspora-FM.docx\" target=\"_blank\" style=\"color: #fff; text-decoration: underline;\">ANRCETI</a>."
    },
    {
        date: "21 decembrie 2025",
        country: "MD",
        content: "Postul de radio <a href=\"https://www.youtube.com/watch?v=BnliCgCoLp4\" target=\"_blank\" class=\"highlight\">\"Diaspora FM\"</a> a revenit în eter pe frecvența <span class=\"freq-style\">97,8 MHz</span> în Bălți, după o lungă absență a sa."
    },
    {
        date: "15 decembrie 2025",
        country: "RO",
        content: "În Târgoviște au început să emită noile licențe <span class=\"freq-style\">88,7 MHz</span> <span class=\"highlight\">Radio Guerrilla</span> și <span class=\"freq-style\">90,5 MHz</span> <span class=\"highlight\">Radio Vocea Evangheliei</span>, ambele cu RDS."
    },
    {
        date: "15 decembrie 2025",
        country: "RO",
        content: "A inceput sa emita in Bucuresti noul post de radio <a href=\"https://www.paginademedia.ro/stiri-media/urban-fm-lansare-bucuresti-22269750\" target=\"_blank\" class=\"highlight\">\"Urban FM\"</a> pe frecventa <span class=\"freq-style\">92,7 MHz</span>. Postul emite relativ de pe acelasi amplasament cu postul <span class=\"highlight\">\"Gold FM\"</span> de pe <span class=\"freq-style\">96,9 MHz</span>, mai exact de pe Strada Lujerului. <a href=\"https://urbanfm.ro\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">Postul</a> emite cu RDS [Urban_FM] si PI [E7A3]."
    },
    {
        date: "5 noiembrie 2025",
        country: "RO",
        content: "Postul de radio <a href=\"https://www.smilefm.ro/\" target=\"_blank\" class=\"highlight\">„Smile FM”</a> a început să emită în Vaslui pe <span class=\"freq-style\">89,7 MHz</span>. Postul emite pe același amplasament cu <span class=\"freq-style\">95,2 MHz</span> <span class=\"highlight\">Radio Guerrilla</span> și <span class=\"freq-style\">106,7 MHz</span> <span class=\"highlight\">Radio Trinitas</span>."
    },
    {
        date: "5 noiembrie 2025",
        country: "RO",
        content: "În urma <a href=\"https://www.paginademedia.ro/cna/cna-retrageri-licente-4-noiembrie-22225460\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">ședinței CNA</a>, au fost retrase două licențe radio, și mai exact <span class=\"highlight\">„Sport Total FM”</span> ce a emis în Victoria - <span class=\"freq-style\">92,8 MHz</span> și <a href=\"https://radiotecuci.ro/\" target=\"_blank\" class=\"highlight\">„Radio Tecuci”</a> ce a emis în Tecuci pe <span class=\"freq-style\">106,9 MHz</span>."
    },
    {
        date: "30 octombrie 2025",
        country: "RO",
        content: "Postul de radio <a href=\"https://www.guerrillaradio.ro/reteaua-radio-guerrilla/\" target=\"_blank\" class=\"highlight\">„Radio Guerrilla”</a> a început să emită în Târgoviște pe <span class=\"freq-style\">88,7 MHz</span>."
    },
    {
        date: "17 octombrie 2025",
        country: "MD",
        content: "În urma <a href=\"https://consiliuaudiovizual.md/news/10-frecvente-radio-acordate-de-ca-in-urma-unui-concurs-inclusiv-unui-post-nou-in-chisinau/\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">ședinței CA</a>, s-au acordat 10 frecvențe radio din cele 28 scoase la concurs, astfel: postul <span class=\"highlight\">„Radio 7”</span> a câștigat Rezina - <span class=\"freq-style\">89,4 MHz</span>, Fălești - <span class=\"freq-style\">93,4 MHz</span>, Taraclia - <span class=\"freq-style\">97,0 MHz</span>, Ceadîr-Lunga - <span class=\"freq-style\">104,2 MHz</span>, Soroca - <span class=\"freq-style\">104,6 MHz</span> și Florești - <span class=\"freq-style\">106,0 MHz</span>; <span class=\"highlight\">„Love Radio”</span> a câștigat Telenești - <span class=\"freq-style\">94,4 MHz</span> și Hîncești - <span class=\"freq-style\">97,4 MHz</span>; <span class=\"highlight\">„Vintage FM”</span> a câștigat fosta frecvență a postului „Radio ZUM 2”, mai exact Chișinău - <span class=\"freq-style\">93,3 MHz</span> și <span class=\"highlight\">„Radio Vocea Speranței”</span> a câștigat frecvența din Căușeni - <span class=\"freq-style\">104,8 MHz</span>."
    },
    {
        date: "23 septembrie 2025",
        country: "RO",
        content: "Au început să emită <a href=\"https://www.facebook.com/sweetfm.ro/photos/sibiu-esti-pregatit-pentru-ceva-explozivsweet-fm-se-lanseaza-in-curand-pe-904-fm/1622858631971756/\" target=\"_blank\" class=\"highlight\">\"Sweet FM\"</a> în Sibiu pe <span class=\"freq-style\">90,4 MHz</span>, respectiv <a href=\"https://www.facebook.com/MonitoruldeVrancea/posts/pfbid02i3fuK7NMA8nAVai3cdTUSk7fiMi3r7LQH9ymoRvZZCFG4t7BWBysRUUGQtwr7vVfl/\" target=\"_blank\" class=\"highlight\">\"Magic FM\"</a> în Focșani pe <span class=\"freq-style\">99,3 MHz</span>. De menționat că „Magic FM” Focșani a pornit cu RDS: [MAGIC_FM][99.3____] și PI [E210] și emite pe același sistem radiant cu „Kiss FM” de pe <span class=\"freq-style\">88,7 MHz</span>."
    },
    {
        date: "20 septembrie 2025",
        country: "RO",
        content: "Postul de radio <span class=\"highlight\">\"Radio Trinitas\"</span> a început să emită în Bistrița (releul Heniu) pe frecvența <span class=\"freq-style\">93,4 MHz</span>."
    },
    {
        date: "19 august 2025",
        country: "RO",
        content: "Postul de radio <a href=\"https://sweetfm.ro/\" target=\"_blank\" class=\"highlight\">„Sweet FM”</a> ce a emis în Murfatlar pe <span class=\"freq-style\">95,9 MHz</span> s-a mutat pe releul din Techirghiol pe <span class=\"freq-style\">95,8 MHz</span> și cu PAR de 500W."
    },
    {
        date: "3 iulie 2025",
        country: "RO",
        content: "Astăzi s-a desfășurat un nou concurs radio, rezultatele sunt următoarele: Alba Iulia - <span class=\"freq-style\">100,5 MHz</span> (Sweet FM), Arad - <span class=\"freq-style\">90,6 MHz</span> (Rock FM), Baia Mare - <span class=\"freq-style\">92,8 MHz</span> (Maramureș FM), Bechet - <span class=\"freq-style\">96,8 MHz</span> (Hit FM), Bistrița / Heniu - <span class=\"freq-style\">93,4 MHz</span> (R.Trinitas), Blaj - <span class=\"freq-style\">105,2 MHz</span> (Radio Someș), Brad - <span class=\"freq-style\">87,7 MHz</span> (Alt FM), București - <span class=\"freq-style\">90,2 MHz</span> (Nostalgia Radio) - <span class=\"freq-style\">92,7 MHz</span> (Urban FM) - <span class=\"freq-style\">107,3 MHz</span> (Euronews Radio), Caransebeș - <span class=\"freq-style\">99,1 MHz</span> (Virgin Radio), Cluj Napoca - <span class=\"freq-style\">92,8 MHz</span> (Radio Dor FM), Costești - <span class=\"freq-style\">94,8 MHz</span> (Radio Someș), Câmpina - <span class=\"freq-style\">103,2 MHz</span> (R.Guerrilla), Câmpulung - <span class=\"freq-style\">88,4 MHz</span> (Pro FM), Deva - <span class=\"freq-style\">93,5 MHz</span> (M1 FM) - <span class=\"freq-style\">98,8 MHz</span> (Sport Total FM), Dorohoi - <span class=\"freq-style\">93,9 MHz</span> (Radio Someș), Focșani - <span class=\"freq-style\">99,3 MHz</span> (Magic FM), Făget / Coșevița - <span class=\"freq-style\">100,9 MHz</span> (Europa FM), Hațeg - <span class=\"freq-style\">89,8 MHz</span> (Radio Q), Horezu - <span class=\"freq-style\">95,1 MHz</span> (Hit FM), Huedin - <span class=\"freq-style\">89,2 MHz</span> (Radio Dor FM), Hunedoara - <span class=\"freq-style\">92,1 MHz</span> (Kiss FM), Huși - <span class=\"freq-style\">97,6 MHz</span> (Smile FM), Iași - <span class=\"freq-style\">97,4 MHz</span> (Ercis FM), Mahmudia - <span class=\"freq-style\">90,9 MHz</span> (Europa FM), Medgidia - <span class=\"freq-style\">93,5 MHz</span> (Nostalgia Radio), Mediaș - <span class=\"freq-style\">95,9 MHz</span> (R.Vocea Speranței), Moldova Nouă - <span class=\"freq-style\">107,8 MHz</span> (Europa FM), Nehoiu - <span class=\"freq-style\">88,2 MHz</span> (Hit FM), Odorheiu Secuiesc - <span class=\"freq-style\">90,9 MHz</span> (City Radio), Onești - <span class=\"freq-style\">92,7 MHz</span> (Ercis FM), Orăștie - <span class=\"freq-style\">92,9 MHz</span> (Melody FM), Pașcani - <span class=\"freq-style\">102,7 MHz</span> (Kiss FM), Petroșani - <span class=\"freq-style\">105,9 MHz</span> (Radio ZU), Piatra Neamț - <span class=\"freq-style\">88,6 MHz</span> (Radio M Plus), Ploiești - <span class=\"freq-style\">95,9 MHz</span> (Focus FM), Rupea - <span class=\"freq-style\">90,3 MHz</span> (Radio Someș), Râmnicu Vâlcea / Cozia - <span class=\"freq-style\">88,6 MHz</span> (Itsy Bitsy), Sibiu - <span class=\"freq-style\">90,4 MHz</span> (Sweet FM) - <span class=\"freq-style\">96,1 MHz</span> (Radio Galaxy), Soveja - <span class=\"freq-style\">88,2 MHz</span> (R.Vocea Evangheliei), Timișoara - <span class=\"freq-style\">89,7 MHz</span> (Radio Nova FM), Turda - <span class=\"freq-style\">107,7 MHz</span> (Radio Dor FM), Turnu Măgurele - <span class=\"freq-style\">90,7 MHz</span> (Digi FM), Târgoviște - <span class=\"freq-style\">88,7 MHz</span> (R.Guerrilla) - <span class=\"freq-style\">90,5 MHz</span> (R.Vocea Evangheliei), Vaslui - <span class=\"freq-style\">89,7 MHz</span> (Smile FM), Văratec - <span class=\"freq-style\">98,1 MHz</span> (Maramureș FM), Zalău - <span class=\"freq-style\">90,8 MHz</span> (Power FM) și Zărnești - <span class=\"freq-style\">88,2 MHz</span> (Europa FM). Frecvențele 99,8 MHz Greci, 107,0 MHz Sulina, 105,4 MHz Toplița și 100,6 MHz Tg.Mureș nu au fost atribuite."
    },
    {
        date: "2 iulie 2025",
        country: "MD",
        content: "Noul post de radio <a href=\"https://www.facebook.com/RadioRomaniaInternational/posts/s-a-lansat-radio-moldova-comratcompania-teleradio-moldova-a-lansat-postul-region/1146956574122697/\" target=\"_blank\" class=\"highlight\">\"Radio Moldova Comrat\"</a> a început să emită în Comrat pe <span class=\"freq-style\">105,6 MHz</span>. De menționat că deține și frecvența <span class=\"freq-style\">104,3 MHz</span> din Vulcănești însă aceasta înca nu emite."
    },
    {
        date: "17 iunie 2025",
        country: "RO",
        content: "<a href=\"https://www.paginademedia.ro/cna/radio-romania-frecvente-radio-22069887\" target=\"_blank\" class=\"highlight\">„Societatea Română de Radio (SRR)”</a> a solicitat la CNA acordarea de 15 frecvențe. Însă, postul public nu a primit niciuna dintre aceste frecvențe, deoarece au întârziat cu solicitarea."
    },
    {
        date: "13 iunie 2025",
        country: "RO",
        content: "CNA a anunțat lista societăților înscrise la concursul de acordare a licențelor audiovizuale pentru 2025. Lista completă cu frecvențele scoase la concurs și dosarele depuse este disponibilă <a href=\"https://cna.ro/IMG/pdf/INSCRIERI_CONCURS_RADIO_2025_-_LOCALITATI.pdf\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">aici</a>."
    },
    {
        date: "1 iunie 2025",
        country: "MD",
        content: "Postul de radio <span class=\"highlight\">„Ai Noștri”</span>, deja cunoscut în mediul online, a început să emită și în eter, la Chișinău, pe frecvența <span class=\"freq-style\">92,1 MHz</span>. Transmisia are loc din turnul de la Telecentru, pe fosta frecvență a postului „Publika FM”."
    },
    {
        date: "25 mai 2025",
        country: "MD",
        content: "A pornit în Chișinău pe <span class=\"freq-style\">98,6 MHz</span> postul de radio <span class=\"highlight\">\"Realitatea FM\"</span>. UPDATE: <a href=\"https://youtu.be/K57FZ6DvMmk\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">Emite cu RDS</a> [RLT_FM__] și PI [1019]."
    },
    {
        date: "22 mai 2025",
        country: "RO",
        content: "CNA a aprobat mutarea postului de radio <a href=\"https://sweetfm.ro/\" target=\"_blank\" class=\"highlight\">\"Sweet FM\"</a> ce a emis în Murfatlar pe <span class=\"freq-style\">95.9 MHz</span> pe SNR Techirghiol, cu modificarea frecvenței în <span class=\"freq-style\">95.8 MHz</span>, respectiv mutarea lui <span class=\"highlight\">\"Radio ZU\"</span> Eforie Nord - <span class=\"freq-style\">100,6 MHz</span> la Mangalia."
    },
    {
        date: "10 mai 2025",
        country: "RO",
        content: "Postul de radio <span class=\"highlight\">\"Radio Vocea Speranței\"</span> ce a emis în Cobadin pe <span class=\"freq-style\">103,5 MHz</span>, și-a mutat emisia la Constanta pe aceeași frecvență."
    },
    {
        date: "10 mai 2025",
        country: "MD",
        content: "Timp de câteva ore au început testele de emisie ale postului de radio <span class=\"highlight\">\"Radio 7\"</span> ce urmează să emită în Comrat pe <span class=\"freq-style\">98,4 MHz</span>."
    },
    {
        date: "7 mai 2025",
        country: "MD",
        content: "<a href=\"https://consiliuaudiovizual.md/news/2-posturi-radio-si-au-extins-aria-de-emisie-prin-obtinerea-de-noi-frecvente/\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">Două posturi din Rep.Moldova au obținut 5 frecvențe noi</a>: <span class=\"highlight\">\"Radio Dar\"</span> cu frecvențele din Ocnița (<span class=\"freq-style\">91,6 MHz</span>), Edineț (<span class=\"freq-style\">88,7 MHz</span>), Nisporeni (<span class=\"freq-style\">97,0 MHz</span>) și Comrat (<span class=\"freq-style\">98,0 MHz</span>), respectiv <span class=\"highlight\">\"Jurnal FM\"</span> care a obținut frecvența din Leova (<span class=\"freq-style\">92,1 MHz</span>)."
    },
    {
        date: "28 aprilie 2025",
        country: "MD",
        content: "Au fost pornite două stații noi ale postului <span class=\"highlight\">\"Radio Moldova Tineret\"</span>: <span class=\"freq-style\">98,1 MHz</span> Șoldănești și <span class=\"freq-style\">101,9 MHz</span> Rezina, și totodată <span class=\"highlight\">\"Radio Moldova\"</span> din Criuleni (<span class=\"freq-style\">103,0 MHz</span>)."
    },
    {
        date: "21 aprilie 2025",
        country: "MD",
        content: "Postul de radio <span class=\"highlight\">\"Radio Drochia\"</span> și-a încetat emisia, deoarece <a href=\"https://consiliuaudiovizual.md/news/doua-frecvente-radio-ramase-disponibile-au-fost-scoase-la-concurs/\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">a expirat licența</a> și nu a mai fost prelungită, frecvența a fost scoasă la concurs. <a href=\"https://www.youtube.com/watch?v=cJE10OQSzos\" target=\"_blank\" style=\"color:#00ff00; text-decoration:underline;\">Clip video cu jingle</a>. De asemenea, în același caz este și <a href=\"https://www.youtube.com/watch?v=87VKOp_WBzw\" target=\"_blank\" class=\"highlight\">Radio Pro Mingir</a>, ce a emis în Mingir pe <span class=\"freq-style\">105,1 MHz</span>."
    },
    {
        date: "18 aprilie 2025",
        country: "MD",
        content: "Postul de radio <a href=\"https://www.frocus.net/main.php?lng=ro&rzd=E-TV&pag=area&g=30#emiter_table\" target=\"_blank\" class=\"highlight\">\"Radio Dar\"</a> a început să emită în Vulcănești, pe <span class=\"freq-style\">88,1 MHz</span>, cu RDS [DAR-FM__][TELEFON:][069383693] și PI [103E]. Pe această frecvență a emis fostul Radio Albena."
    },
    {
        date: "14 aprilie 2025",
        country: "MD",
        content: "Postul de radio <a href=\"https://www.frocus.net/main.php?lng=ro&rzd=E-TV&pag=area&g=223#emiter_table\" target=\"_blank\" class=\"highlight\">\"Radio Plai\"</a> a început să emită în Țareuca (Rezina), pe <span class=\"freq-style\">90,3 MHz</span>. De menționat că acesta a emis în Trifești, iar apoi mutat în Țareuca, în 2023 (conform <a href=\"https://i.postimg.cc/brb57xXC/Captur-de-ecran-2025-04-17-104208.png\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">fmlist</a>)."
    },
    {
        date: "14 aprilie 2025",
        country: "MD",
        content: "Postul de radio <a href=\"https://www.frocus.net/main.php?lng=ro&rzd=E-TV&pag=area&g=15#emiter_table\" target=\"_blank\" class=\"highlight\">\"Radio Soroca\"</a> pe <span class=\"freq-style\">104,6 MHz</span> și-a încetat emisia, iar frecvența a fost scoasă la concurs."
    },
    {
        date: "1 aprilie 2025",
        country: "RO",
        content: "Postul de radio <a href=\"https://www.paginademedia.ro/cna/radio-minisat-dispare-21985360\" target=\"_blank\" class=\"highlight\">\"Radio Minisat\"</a> a fost preluat de către <span class=\"highlight\">Radio ZU</span>, cu aprobarea CNA."
    },
    {
        date: "25 martie 2025",
        country: "MD",
        content: "<a href=\"https://consiliuaudiovizual.md/news/26-de-frecvente-radio-au-fost-scoase-la-concurs/\" target=\"_blank\" class=\"highlight\">Consiliul Audiovizualului</a> a anunțat un nou concurs cu 26 de frecvențe radio."
    },
    {
        date: "24 martie 2025",
        country: "RO",
        content: "S-a relansat online postul de radio <a href=\"https://vibefm.ro\" target=\"_blank\" class=\"highlight\">\"Vibe FM\"</a>, de data asta cu muzică românească nostalgică."
    },
    {
        date: "12 martie 2025",
        country: "MD",
        content: "<a href=\"https://consiliuaudiovizual.md/news/23-de-frecvente-radio-acordate-de-ca-in-urma-unui-concurs/\" target=\"_blank\" class=\"highlight\">Consiliul Audiovizualului</a> a acordat 23 de frecvențe radio din cele 48 scoase la concurs."
    },
    {
        date: "3 martie 2025",
        country: "RO",
        content: "Postul de radio <a href=\"https://www.paginademedia.ro/cna/radio-smart-s-a-inchis-21955125\" target=\"_blank\" class=\"highlight\">\"Smart Radio\"</a> a încetat să mai emită în București, pe <span class=\"freq-style\">107,3 MHz</span>. Postul va continua să emită doar online."
    },
    {
        date: "26 februarie 2025",
        country: "MD",
        content: "<a href=\"https://www.frocus.net/main.php?lng=ro&rzd=E-TV&pag=e-kanaly&v=1169#description\" target=\"_blank\" class=\"highlight\">\"Hit FM Moldova\"</a> a început să emită în Soroca pe <span class=\"freq-style\">103,1 MHz</span> și Rezina pe <span class=\"freq-style\">92,9 MHz</span>."
    },
    {
        date: "25 februarie 2025",
        country: "MD",
        content: "Postul de radio <a href=\"https://www.frocus.net/main.php?lng=ro&rzd=E-TV&pag=area&g=68#emiter_table\" target=\"_blank\" class=\"highlight\">\"Radio Relax\"</a> a început să emită în Vadul lui Vodă pe <span class=\"freq-style\">94,5 MHz</span>."
    },
    {
        date: "12 februarie 2025",
        country: "MD",
        content: "Postul de radio <span class=\"highlight\">\"City FM\"</span> a început să emită în Bălți pe <span class=\"freq-style\">103,9 MHz</span> (ex. Russkoe Liubimoe), cu RDS [CITY_FM_]."
    },
    {
        date: "3 februarie 2025",
        country: "RO",
        content: "Postul de radio <span class=\"highlight\">\"Kiss FM\"</span> a început să emită în Drobeta-Turnu Severin pe <span class=\"freq-style\">101,2 MHz</span>."
    },
    {
        date: "31 ianuarie 2025",
        country: "MD",
        content: "Posturile de radio <span class=\"highlight\">\"R.Albena\"</span> din Comrat pe <span class=\"freq-style\">95,9 MHz</span> și <span class=\"highlight\">\"R.Roks\"</span> din Bălți pe <span class=\"freq-style\">96,1 MHz</span> au fost oprite și introduse în lista concursului radio."
    },
    {
        date: "30 ianuarie 2025",
        country: "MD",
        content: "Postul de radio <span class=\"highlight\">\"Jurnal FM\"</span> a început să emită în Cantemir pe <span class=\"freq-style\">102,4 MHz</span>, fără RDS."
    },
    {
        date: "28 ianuarie 2025",
        country: "MD",
        content: "Posturile de radio <span class=\"highlight\">Rodnoe Radio</span> și <span class=\"highlight\">R.Albena</span> au încetat să mai emită în eter, deoarece nu au fost prelungite licențele acestora."
    },
    {
        date: "24 ianuarie 2025",
        country: "MD",
        content: "Consiliul Audiovizual a eliberat 48 de frecvențe radio (sursa: <a href=\"https://unimedia.info/ro/news/086a9f7364d52a3c/doc-consiliul-audiovizualului-scoate-la-concurs-48-de-frecvente-radio-ce-trebuie-sa-contina-dosarul-de-aplicare.html\" target=\"_blank\" style=\"color:#fff; text-decoration:underline;\">unimedia.info</a>)."
    }
];
