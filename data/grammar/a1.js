// @id|seviye|Türkçe başlık|İngilizce başlık
// T açıklama · N amaç/neden · F formül · + olumlu · - olumsuz · ? soru · G günlük hayat  (İngilizce|Türkçe)
// H yanlış|doğru|neden · Q soru|doğru|yanlış|yanlış|açıklama
ADD_GRAMMAR(String.raw`
@alfabe|A1|İngilizce Alfabe|The Alphabet
T İngiliz alfabesinde 26 harf vardır: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z. Türkçedeki ç, ğ, ı, ö, ş, ü yoktur; Türkçede olmayan Q, W ve X vardır.
T Harflerin adları: A (ey), B (bi), C (si), D (di), E (i), F (ef), G (ci), H (eyç), I (ay), J (cey), K (key), L (el), M (em), N (en), O (ou), P (pi), Q (kyu), R (ar), S (es), T (ti), U (yu), V (vi), W (dabılyu), X (eks), Y (vay), Z (zed / zi).
N Adını, e-posta adresini veya adresini söylerken harf harf kodlamak (spelling) gerekir. Türkçede yazıldığı gibi okunur; İngilizcede harfin adı ile kelimedeki sesi farklıdır.
F My name is ... . It is spelled A-L-I.
+ My name is Ece. E-C-E.|Benim adım Ece. E-C-E.
+ The word "cat" has three letters.|"Cat" kelimesinin üç harfi var.
- English does not have the letter "ş".|İngilizcede "ş" harfi yoktur.
? How do you spell your name?|Adınızı nasıl kodlarsınız?
? Is it with a "C" or a "K"?|"C" ile mi, "K" ile mi?
G Can you spell your surname, please?|Soyadınızı kodlar mısınız lütfen?
G My email is ali at mail dot com.|E-postam ali@mail.com.
H i am Ali.|I am Ali.|"Ben" anlamındaki I her zaman büyük yazılır.
H monday|Monday|Gün, ay, dil ve ülke adları büyük harfle başlar.
Q İngiliz alfabesinde kaç harf vardır?|26|29|24|Türk alfabesinde 29, İngiliz alfabesinde 26 harf vardır.
Q Hangi harf İngilizcede vardır ama Türkçede yoktur?|W|Ç|Ş|Q, W ve X Türk alfabesinde yoktur.
Q "I" harfinin adı nasıl okunur?|ay|i|ı|I harfi "ay", E harfi "i" diye okunur.
Q Hangisi doğru yazılmıştır?|I am from Turkey.|i am from Turkey.|I am from turkey.|I zamiri ve ülke adları büyük yazılır.
@sesler|A1|Harflerin Sesleri|Letter Sounds
T İngilizcede bir harf farklı kelimelerde farklı okunabilir: "a" harfi cat'te /æ/ (açık e), car'da /ɑː/ (uzun a), cake'te /eɪ/ (ey) sesi verir.
T Türkçede olmayan sesler: /θ/ think (dil dişlerin arasında, peltek s), /ð/ this (peltek z), /w/ water (dudaklar yuvarlak, "v" değil), /ŋ/ sing (genizden n).
T Kelime sonundaki sessiz "e" genelde okunmaz ama önceki sesliyi uzatır: hat /hæt/ → hate /heɪt/. "sh" = ş, "ch" = ç, "ph" = f, "kn" başında k okunmaz.
N Kelimeyi yazıldığı gibi okursan anlaşılmayabilirsin. Bu yüzden her kelimeyi sesiyle birlikte öğren; uygulamadaki ses düğmesini kullan.
F sh = ş (she) · ch = ç (chair) · th = peltek s/z (think, this) · ph = f (phone)
+ She has a black hat.|Siyah bir şapkası var.
+ I think this is the third door.|Sanırım bu üçüncü kapı.
- The "k" in "know" is not pronounced.|"Know" kelimesindeki "k" okunmaz.
? How do you pronounce this word?|Bu kelime nasıl okunur?
G Sorry, can you say that again?|Pardon, tekrar söyler misiniz?
G What does this word sound like?|Bu kelimenin sesi nasıl?
H "tink" (think)|/θɪŋk/|"th" sesi "t" değildir; dil ucu dişlerin arasına gelir.
H "vater" (water)|/ˈwɔːtər/|W sesi V değildir; dudakları "u" der gibi yuvarla.
Q "Phone" kelimesinde "ph" nasıl okunur?|f|p|ph|"ph" birleşimi f sesi verir.
Q Hangi kelimede "th" sesi "this" ile aynıdır?|mother|think|three|this ve mother'da /ð/, think ve three'de /θ/ vardır.
Q "Know" kelimesinde hangi harf okunmaz?|k|n|o|"kn" ile başlayan kelimelerde k okunmaz.
Q "sh" birleşimi hangi sesi verir?|ş|ç|s|she, shop, fish: ş sesi.
@cumle-duzeni|A1|Cümle Yapısı (Özne + Fiil + Nesne)|Word Order
T Türkçede fiil sondadır: "Ben kahve severim." İngilizcede fiil öznenin hemen ardından gelir: "I like coffee." (Ben severim kahve).
T İngilizcede özne atılamaz. Türkçede "Yorgunum" yeter, çünkü ek özneyi gösterir. İngilizcede "I am tired" demek zorundasın.
T Yer ve zaman genelde sona gelir: önce yer, sonra zaman.
N İngilizcede ek az olduğu için kimin ne yaptığını kelimelerin sırası belirler. "The dog sees the cat" ile "The cat sees the dog" aynı kelimelerle zıt anlamlıdır.
F Özne + Fiil + Nesne + Yer + Zaman
+ I drink coffee at home in the morning.|Sabahları evde kahve içerim.
+ My brother plays football.|Kardeşim futbol oynar.
+ We eat dinner at seven.|Akşam yemeğini yedide yeriz.
- I do not drink tea.|Çay içmem.
? Do you like coffee?|Kahve sever misin?
G I need a taxi now.|Şimdi bir taksiye ihtiyacım var.
G We live in Istanbul.|İstanbul'da yaşıyoruz.
H I coffee like.|I like coffee.|Fiil nesneden önce gelir.
H Is cold today.|It is cold today.|Özne yazılmak zorundadır; hava ve saat için "it" kullanılır.
Q Doğru sıralama hangisi?|She reads books.|She books reads.|Reads she books.|Özne + fiil + nesne.
Q "Her gün okula giderim."|I go to school every day.|I every day to school go.|Go I to school every day.|Yer önce, zaman sonda.
Q ___ is very hot today.|It|There|He|Hava durumunda özne "it" olur.
Q "Onlar İngilizce konuşur."|They speak English.|They English speak.|English they speak.|Fiil özneden hemen sonra gelir.
@zamirler|A1|Şahıs Zamirleri|Subject Pronouns
T Zamir, ismin yerine geçer: I (ben), you (sen/siz), he (o, erkek), she (o, kadın), it (o, nesne/hayvan), we (biz), they (onlar).
T Türkçedeki tek "o" İngilizcede üçe ayrılır: he, she, it. "You" hem sen hem siz demektir; kibar hâli ayrı değildir.
N Aynı ismi tekrar etmemek ve fiilin hangi kişiye ait olduğunu göstermek için kullanılır.
F Zamir + fiil · He = erkek · She = kadın · It = nesne/hayvan · They = çoğul
+ She is a doctor.|O bir doktor.
+ They live in Ankara.|Onlar Ankara'da yaşıyor.
+ It is a big house.|O büyük bir ev.
- He is not my brother.|O benim kardeşim değil.
? Are you ready?|Hazır mısın?
? Is she at home?|O evde mi?
G This is Can. He is my neighbor.|Bu Can. O benim komşum.
G Where are my keys? They are on the table.|Anahtarlarım nerede? Masanın üstünde.
H My mother is a nurse. He is kind.|My mother is a nurse. She is kind.|Kadınlar için "she" kullanılır.
H The books are new. It are good.|The books are new. They are good.|Çoğul nesneler için "they" kullanılır.
Q My father is tall. ___ is 1.90.|He|She|It|Erkek için he.
Q Ayşe and I are friends. ___ are at school.|We|They|She|"Ayşe ve ben" = biz.
Q Look at the cat. ___ is black.|It|They|You|Hayvan için it.
Q Tom and Mary are here. ___ are happy.|They|We|He|İki kişi = onlar.
@am-is-are|A1|Am / Is / Are (Olmak Fiili)|The Verb "to be"
T Türkçedeki "-im, -sin, -dir" eklerinin görevini İngilizcede am, is, are yapar: "Öğrenciyim" = "I am a student."
T I ile am; he, she, it ile is; you, we, they ile are kullanılır. Konuşmada kısalır: I'm, he's, they're.
N Bir şeyin ne, nasıl veya nerede olduğunu söylemek için kullanılır: meslek, duygu, yaş, yer. İngilizcede fiilsiz cümle olmaz; bu yüzden isim ve sıfat cümlelerinde am/is/are şarttır.
F + Özne + am/is/are + isim/sıfat/yer
F - Özne + am/is/are + not + ...
F ? Am/Is/Are + özne + ... ?
+ I am happy.|Mutluyum.
+ She is a teacher.|O bir öğretmen.
+ We are at home.|Evdeyiz.
- I am not hungry.|Aç değilim.
- They aren't students.|Onlar öğrenci değil.
? Are you tired?|Yorgun musun?
? Is he your brother?|O senin kardeşin mi?
G I'm thirty years old.|Otuz yaşındayım.
G Where are you? I'm on the bus.|Neredesin? Otobüsteyim.
H I happy.|I am happy.|Sıfat cümlesinde am/is/are atılamaz.
H I have 20 years old.|I am 20 years old.|Yaş "have" ile değil "be" ile söylenir.
Q She ___ from Italy.|is|are|am|he/she/it + is.
Q ___ you a student?|Are|Is|Am|you + are; soruda başa gelir.
Q I ___ not tired.|am|is|are|I + am.
Q My friends ___ here.|are|is|am|friends çoğul = they + are.
Q "Hava soğuk değil."|It isn't cold.|It doesn't cold.|It not cold.|Sıfatla olumsuz: is not.
@articles|A1|A / An / The (Tanımlıklar)|Articles
T A ve an "herhangi bir" demektir ve yalnızca sayılabilen tekil isimlerin önünde kullanılır. Ünlü SESLE başlayan kelimelerin önünde an olur: an apple, an hour (h okunmaz); a university ("yu" sesi).
T The, konuşan ve dinleyenin hangisi olduğunu bildiği şey için kullanılır: "The door is open." (o bildiğimiz kapı).
T Genel konuşurken çoğul ve sayılamayan isimlerde hiçbiri kullanılmaz: I like music.
N İlk kez söz ederken a/an, ikinci kez söz ederken the denir. Türkçede bunu "bir" ve "-i" eki ile yaparız: "Bir film izledim. Film güzeldi."
F a + ünsüz ses · an + ünlü ses · the + bilinen/tek olan
+ I have a car. The car is red.|Bir arabam var. Araba kırmızı.
+ She is an engineer.|O bir mühendis.
+ The sun is hot.|Güneş sıcaktır.
- I don't have a pen.|Kalemim yok.
? Is there a bank near here?|Yakında bir banka var mı?
G Can I have a coffee, please?|Bir kahve alabilir miyim lütfen?
G Close the window, please.|Pencereyi kapat lütfen.
H She is teacher.|She is a teacher.|Mesleklerin önünde a/an gerekir.
H I like the cats. (genel)|I like cats.|Genel anlamda çoğul isimde "the" kullanılmaz.
Q I eat ___ apple every day.|an|a|the|apple ünlü sesle başlar.
Q He is ___ doctor.|a|an|-|Meslek: a + ünsüz ses.
Q ___ moon is beautiful tonight.|The|A|An|Tek olan şeylerde the.
Q It takes ___ hour.|an|a|-|"hour" kelimesinde h okunmaz: an hour.
Q I bought a book. ___ book is great.|The|A|An|İkinci kez söz edilen: the.
@cogul|A1|İsimler: Tekil ve Çoğul|Nouns: Singular and Plural
T İsim; kişi, yer, nesne veya kavram adıdır. Çoğul yapmak için genelde -s eklenir: book → books.
T s, x, ch, sh ile bitenlere -es: bus → buses. Ünsüz + y → -ies: baby → babies. f/fe → -ves: knife → knives.
T Düzensizler: man → men, woman → women, child → children, foot → feet, tooth → teeth, mouse → mice, person → people, fish → fish, sheep → sheep.
N Türkçede "üç kitap" deriz, -lar eklemeyiz. İngilizcede sayı birden büyükse isim mutlaka çoğul olur: three books.
F tekil + s / es / ies / ves
+ I have two cats.|İki kedim var.
+ The children are in the park.|Çocuklar parkta.
+ These boxes are heavy.|Bu kutular ağır.
- I don't have any brothers.|Hiç erkek kardeşim yok.
? How many students are there?|Kaç öğrenci var?
G Two teas and three coffees, please.|İki çay, üç kahve lütfen.
G My feet hurt.|Ayaklarım ağrıyor.
H three book|three books|Sayıdan sonra isim çoğul olur.
H two childs|two children|child düzensizdir: children.
Q I have three ___.|sisters|sister|sisteres|Birden fazla: -s.
Q There are five ___ in the room.|women|womans|womens|woman → women.
Q The ___ are very cute.|babies|babys|babyes|Ünsüz + y → ies.
Q Brush your ___.|teeth|tooths|teeths|tooth → teeth.
@this-that|A1|This / That / These / Those|Demonstratives
T Yakındaki tek şey: this (bu). Uzaktaki tek şey: that (şu, o). Yakındaki çok şey: these (bunlar). Uzaktaki çok şey: those (şunlar).
N Neyi kastettiğini, uzaklığını ve sayısını tek kelimeyle göstermek için kullanılır.
F This/That + is + tekil · These/Those + are + çoğul
+ This is my phone.|Bu benim telefonum.
+ Those shoes are expensive.|Şu ayakkabılar pahalı.
+ These are my parents.|Bunlar annemle babam.
- That is not my bag.|O benim çantam değil.
? What is this?|Bu ne?
? Are these your keys?|Bunlar senin anahtarların mı?
G How much is this?|Bu ne kadar?
G Hello, this is Ayşe. (telefonda)|Merhaba, ben Ayşe.
H This books are new.|These books are new.|Çoğul isimle these/those.
H These is my car.|This is my car.|Tekil: this is.
Q ___ is my brother. (yanımda)|This|These|Those|Yakın + tekil.
Q ___ flowers over there are nice.|Those|That|This|Uzak + çoğul.
Q Are ___ your glasses? (elimde)|these|this|that|glasses çoğul, yakın.
Q Look at ___ bird in the sky!|that|those|these|Uzak + tekil.
@sifatlar|A1|Sıfatlar|Adjectives
T Sıfat ismi niteler ve Türkçedeki gibi isimden önce gelir: a red car (kırmızı bir araba). "Be" fiilinden sonra da gelir: The car is red.
T Sıfatlar asla çoğul olmaz: red cars (reds cars değil).
T Birden çok sıfat varsa sıra: düşünce + boyut + yaş + renk + köken/malzeme: a beautiful small old white wooden house.
N Nasıl bir şeyden söz ettiğini belirginleştirmek için kullanılır.
F a/an + sıfat + isim · özne + be + sıfat
+ It is a big house.|Büyük bir ev.
+ My room is small but nice.|Odam küçük ama güzel.
+ They are good students.|Onlar iyi öğrenciler.
- The soup isn't hot.|Çorba sıcak değil.
? Is your job difficult?|İşin zor mu?
G I want a large coffee.|Büyük boy kahve istiyorum.
G The food is delicious!|Yemek lezzetli!
H a car red|a red car|Sıfat isimden önce gelir.
H two bigs houses|two big houses|Sıfat çoğul eki almaz.
Q She has ___.|long black hair|hair long black|black hair long|Boyut + renk + isim.
Q They are ___ people.|nice|nices|a nice|Sıfat çoğul olmaz.
Q It is ___ old car.|an|a|-|"old" ünlü sesle başlar: an.
Q "Bu çanta ağır."|This bag is heavy.|This heavy bag is.|This is bag heavy.|Özne + be + sıfat.
@iyelik|A1|İyelik: My / Your / Ali's|Possessives
T Kimin olduğunu isimden önce gelen kelime gösterir: my, your, his, her, its, our, their + isim. Türkçedeki "benim arabam"da hem "benim" hem "-m" vardır; İngilizcede yalnızca "my car".
T Kişi adına 's eklenir: Ali's car (Ali'nin arabası). Çoğul -s'den sonra yalnızca kesme: my parents' house.
T İsim kullanmadan: mine, yours, his, hers, ours, theirs (benimki, seninki...).
N Sahipliği ve akrabalığı anlatmak için kullanılır.
F my/your/his/her/our/their + isim · Kişi + 's + isim
+ Her name is Zeynep.|Onun adı Zeynep.
+ This is my sister's room.|Bu, kız kardeşimin odası.
+ This pen is mine.|Bu kalem benim.
- It is not our car.|O bizim arabamız değil.
? Is this your coat?|Bu senin palton mu?
? Whose bag is this?|Bu kimin çantası?
G What is your phone number?|Telefon numaran ne?
G My mother's soup is the best.|Annemin çorbası en iyisidir.
H He is Ali. Her car is new.|He is Ali. His car is new.|Erkek sahip: his; kadın sahip: her.
H the car of Ali|Ali's car|Kişilerde 's kullanılır.
Q This is Emma and this is ___ husband.|her|his|she|Sahip Emma (kadın): her.
Q We love ___ dog.|our|we|us|Biz → our.
Q That is my ___ house.|brother's|brothers|brother|Kardeşimin: brother's.
Q This book is ___. (benim)|mine|my|me|Arkasında isim yok: mine.
@have-has|A1|Have / Has (Sahip Olmak)|Have / Has
T "Var" ile sahip olduğumuzu söylerken have/has kullanırız: "Bir arabam var" = "I have a car" (ben sahibim bir araba).
T I, you, we, they → have. He, she, it → has. Olumsuz ve soruda do/does gelir, fiil have'e döner: She doesn't have. Has olumsuzda kullanılmaz.
N Sahiplik, aile, özellik ve hastalık anlatır: I have a headache. Ayrıca yemek-içmek için: have breakfast.
F + Özne + have/has + isim
F - Özne + don't/doesn't + have + isim
F ? Do/Does + özne + have + isim ?
+ I have a car.|Bir arabam var.
+ She has two children.|İki çocuğu var.
- We don't have time.|Zamanımız yok.
- He doesn't have a job.|İşi yok.
? Do you have a pen?|Kalemin var mı?
? Does she have a brother?|Erkek kardeşi var mı?
G I have a headache.|Başım ağrıyor.
G We have breakfast at eight.|Sekizde kahvaltı yaparız.
H She have a cat.|She has a cat.|he/she/it → has.
H He doesn't has a car.|He doesn't have a car.|doesn't'tan sonra fiil yalın olur.
Q My father ___ a new phone.|has|have|is|he → has.
Q I ___ any money.|don't have|haven't not|doesn't have|I + don't have.
Q ___ you have a dog?|Do|Does|Are|you → Do.
Q Does he ___ a sister?|have|has|having|Does'tan sonra yalın fiil.
@there-is|A1|There is / There are|There is / There are
T Bir yerde bir şeyin VAR olduğunu söyler. "Masada bir kitap var" = "There is a book on the table."
T Tekil ve sayılamayan: there is. Çoğul: there are. Have ile karıştırma: have = birinin sahip olması, there is = bir yerde bulunması.
N Bir yeri tanıtırken veya bir şeyin bulunup bulunmadığını sorarken kullanılır.
F There is + a/an + tekil + yer · There are + çoğul + yer
F Is there a ... ? · Are there any ... ?
+ There is a cat under the table.|Masanın altında bir kedi var.
+ There are two banks on this street.|Bu caddede iki banka var.
- There isn't any milk in the fridge.|Buzdolabında hiç süt yok.
- There aren't any chairs.|Hiç sandalye yok.
? Is there a pharmacy near here?|Yakında eczane var mı?
? Are there any questions?|Soru var mı?
G There is a problem with my room.|Odamda bir sorun var.
G There are ten people in the queue.|Kuyrukta on kişi var.
H In my room has a bed.|There is a bed in my room.|Yerde bulunma "there is" ile anlatılır.
H There is three books.|There are three books.|Çoğulda there are.
Q ___ a park near my house.|There is|There are|It has|Tekil: there is.
Q There ___ many cars today.|are|is|have|Çoğul: are.
Q ___ there any eggs?|Are|Is|Do|eggs çoğul.
Q There isn't ___ water.|any|some|a|Olumsuzda any.
@yer-edatlari|A1|Yer Edatları: In / On / At / Under|Prepositions of Place
T Türkçede ek olan "-de, içinde, üstünde" İngilizcede isimden ÖNCE gelen ayrı kelimedir: masanın üstünde = on the table.
T in: içinde, kapalı alan, şehir, ülke (in the box, in Turkey). on: yüzeyin üstünde (on the wall, on the floor). at: bir nokta (at the door, at home, at work).
T Diğerleri: under (altında), next to (yanında), between (arasında), behind (arkasında), in front of (önünde), near (yakınında), opposite (karşısında).
N Nerede sorusuna cevap vermek için kullanılır.
F be + edat + the + yer
+ The keys are in my bag.|Anahtarlar çantamda.
+ The picture is on the wall.|Resim duvarda.
+ I am at the bus stop.|Otobüs durağındayım.
- The dog isn't under the bed.|Köpek yatağın altında değil.
? Is the bank next to the hotel?|Banka otelin yanında mı?
G I live in Izmir.|İzmir'de yaşıyorum.
G She is at work.|O işte.
H I am in home.|I am at home.|Kalıp: at home, at work, at school.
H the table on|on the table|Edat isimden önce gelir.
Q The milk is ___ the fridge.|in|on|at|İçinde: in.
Q There is a clock ___ the wall.|on|in|under|Yüzeyde: on.
Q My sister is ___ school.|at|on|under|Kalıp: at school.
Q They live ___ Germany.|in|at|on|Ülke ve şehirde in.
@zaman-edatlari|A1|Zaman Edatları ve Saat|Prepositions of Time & Telling the Time
T at: saatler ve gece (at 7 o'clock, at night). on: günler ve tarihler (on Monday, on 5 May). in: ay, yıl, mevsim, günün bölümleri (in June, in 2025, in the morning).
T Saat: It is three o'clock (3:00). It is half past three (3:30). It is quarter past three (3:15). It is quarter to four (3:45). ABD'de yarım için "three thirty" yaygındır.
N Zamanı genelden özele doğru düşün: in (geniş) → on (gün) → at (nokta).
F at + saat · on + gün · in + ay/yıl/mevsim
+ The lesson starts at nine.|Ders dokuzda başlar.
+ I go to the gym on Fridays.|Cumaları spor salonuna giderim.
+ My birthday is in March.|Doğum günüm martta.
- We don't work on Sundays.|Pazar günleri çalışmayız.
? What time is it?|Saat kaç?
G It is half past ten.|Saat on buçuk.
G See you on Monday!|Pazartesi görüşürüz!
H in Monday|on Monday|Günlerle on.
H half past four = 3:30 sanmak|4:30|half past four = dördü yarım saat geçiyor = 4:30.
Q I get up ___ seven o'clock.|at|in|on|Saat: at.
Q It is very cold ___ winter.|in|on|at|Mevsim: in.
Q The party is ___ Saturday.|on|in|at|Gün: on.
Q "Saat 8:15"|It is quarter past eight.|It is quarter to eight.|It is half past eight.|past = geçiyor, to = var.
@present-simple|A1|Geniş Zaman: Olumlu|Present Simple (Affirmative)
T Alışkanlıklar, rutinler ve genel gerçekler için kullanılır: "Her gün çay içerim."
T Fiil yalın hâldedir; yalnızca he, she, it ile -s alır: I work / She works. o, s, x, ch, sh ile bitenler -es: goes, watches. Ünsüz + y → -ies: study → studies.
N Türkçedeki "-r/-ar/-ır" eki. "-s" eki yalnızca üçüncü tekil kişiyi gösterir; çoğul anlamına gelmez.
F I/You/We/They + fiil · He/She/It + fiil + s
+ I work in a bank.|Bir bankada çalışırım.
+ She drinks tea every morning.|Her sabah çay içer.
+ The sun rises in the east.|Güneş doğudan doğar.
- I don't work on Sundays.|Pazarları çalışmam.
? Do you work here?|Burada mı çalışıyorsun?
G My son goes to school by bus.|Oğlum okula otobüsle gider.
G The shop opens at nine.|Dükkân dokuzda açılır.
H He work here.|He works here.|he/she/it ile -s gerekir.
H I am work every day.|I work every day.|Geniş zamanda am/is/are kullanılmaz.
Q My mother ___ very well.|cooks|cook|cooking|she → -s.
Q They ___ in Bursa.|live|lives|living|they → yalın.
Q He ___ TV in the evening.|watches|watchs|watch|ch → -es.
Q She ___ English at university.|studies|studys|study|y → ies.
@do-does|A1|Do / Does: Olumsuz ve Soru|Present Simple: Negatives & Questions
T Fiil cümlelerinde olumsuz ve soru için yardımcı fiil gerekir: do (I, you, we, they) ve does (he, she, it).
T Does, -s ekini kendi üzerine alır; bu yüzden asıl fiil yalın kalır: She works → She doesn't work → Does she work?
N Türkçede "-mi" ve "-me/-ma" ekleriyle yaptığımız işi İngilizcede do/does yapar. Kısa cevap da onunla verilir: Yes, I do. / No, she doesn't.
F - Özne + don't/doesn't + yalın fiil
F ? Do/Does + özne + yalın fiil ?
+ Yes, I do like coffee.|Evet, kahveyi severim.
+ She does her homework.|Ödevini yapar.
- I don't eat meat.|Et yemem.
- He doesn't speak English.|İngilizce konuşmaz.
? Do you live here?|Burada mı yaşıyorsun?
? Does she work at the hospital?|Hastanede mi çalışıyor?
G Do you speak English?|İngilizce konuşur musunuz?
G Sorry, I don't understand.|Üzgünüm, anlamıyorum.
H She doesn't likes tea.|She doesn't like tea.|doesn't'tan sonra -s olmaz.
H Are you like pizza?|Do you like pizza?|Fiil cümlesinde soru do ile kurulur.
Q ___ your brother play tennis?|Does|Do|Is|he → Does.
Q We ___ watch TV.|don't|doesn't|aren't|we → don't.
Q Does he ___ here?|work|works|working|Does + yalın fiil.
Q "Yes, she ___."|does|do|is|Kısa cevap: Yes, she does.
@soru-kelimeleri|A1|Soru Cümleleri ve Soru Kelimeleri|Question Words
T what (ne), who (kim), where (nerede), when (ne zaman), why (neden), how (nasıl), which (hangi), whose (kimin), how many (kaç, sayılabilen), how much (ne kadar, sayılamayan/fiyat), how old (kaç yaşında), how often (ne sıklıkta).
T Soru kelimesi her zaman başa gelir, ardından yardımcı fiil, sonra özne gelir. Türkçede ise "Nerede" cümlenin içinde durabilir.
T Soru kelimesi özneyse do/does kullanılmaz: Who lives here?
N Evet/hayır dışında bilgi almak için kullanılır.
F Soru kelimesi + do/does + özne + fiil ? · Soru kelimesi + am/is/are + özne ?
+ I know where he lives.|Nerede yaşadığını biliyorum.
- I don't know why.|Nedenini bilmiyorum.
? Where do you live?|Nerede yaşıyorsun?
? What is your job?|Mesleğin ne?
? How many children do you have?|Kaç çocuğun var?
? Who works here?|Burada kim çalışıyor?
G How much is this shirt?|Bu gömlek ne kadar?
G How are you today?|Bugün nasılsın?
H Where you live?|Where do you live?|Yardımcı fiil do gerekir.
H How many money?|How much money?|Para sayılamaz: how much.
Q ___ is your birthday?|When|Who|Where|Zaman sorusu.
Q ___ do you go to work? By bus.|How|What|Why|Araç: nasıl.
Q How ___ sisters do you have?|many|much|old|Sayılabilen: many.
Q ___ are you sad? Because I am tired.|Why|What|When|because → why.
@siklik|A1|Sıklık Zarfları|Adverbs of Frequency
T always (%100 her zaman), usually (genellikle), often (sık sık), sometimes (bazen), rarely (nadiren), never (%0 asla).
T Yeri: asıl fiilden ÖNCE, be fiilinden SONRA. I always drink tea. / I am always late.
T Never zaten olumsuzdur; don't ile birlikte kullanılmaz. Türkçede "asla içmem" deriz, İngilizcede "I never drink".
N Ne sıklıkta yaptığını söylemek için kullanılır. Soru: How often?
F Özne + zarf + fiil · Özne + be + zarf
+ I usually get up at seven.|Genellikle yedide kalkarım.
+ She is always happy.|O her zaman mutludur.
- We don't often eat out.|Sık sık dışarıda yemeyiz.
- He never smokes.|Asla sigara içmez.
? How often do you exercise?|Ne sıklıkta egzersiz yaparsın?
? Do you always walk to work?|İşe her zaman yürür müsün?
G I go to the market twice a week.|Haftada iki kez pazara giderim.
G Sometimes I work from home.|Bazen evden çalışırım.
H I drink always tea.|I always drink tea.|Zarf fiilden önce gelir.
H I don't never eat fish.|I never eat fish.|Çift olumsuz olmaz.
Q She ___ late.|is never|never is|doesn't never|be + zarf.
Q I ___ to music.|often listen|listen often to|am often listen|Zarf fiilden önce.
Q "%0" hangisidir?|never|rarely|sometimes|never = asla.
Q ___ do you see your parents? Every week.|How often|How many|How long|Sıklık sorusu.
@can|A1|Can / Can't (Yetenek, İzin, Rica)|Can
T "-ebilmek" anlamındadır. Bütün kişilerde aynıdır, -s almaz ve kendisinden sonra yalın fiil gelir: She can swim.
T Olumsuz: can't (cannot). Soru: Can başa gelir. Do/does gerekmez, çünkü can kendisi yardımcı fiildir.
N Yetenek (I can drive), izin (Can I sit here?) ve rica (Can you help me?) için kullanılır.
F Özne + can/can't + yalın fiil · Can + özne + yalın fiil ?
+ I can swim.|Yüzebilirim.
+ She can speak three languages.|Üç dil konuşabilir.
- He can't drive.|Araba süremez.
- We can't hear you.|Seni duyamıyoruz.
? Can you help me?|Bana yardım edebilir misin?
? Can I open the window?|Pencereyi açabilir miyim?
G Can I pay by card?|Kartla ödeyebilir miyim?
G Can you speak slowly, please?|Yavaş konuşabilir misiniz lütfen?
H She can to swim.|She can swim.|can'den sonra to gelmez.
H He cans drive.|He can drive.|can -s almaz.
Q My sister can ___ the piano.|play|plays|to play|can + yalın fiil.
Q ___ you swim?|Can|Do can|Are|Can başa gelir.
Q I ___ find my keys. Where are they?|can't|can|don't can|Bulamıyorum: can't.
Q "Buraya oturabilir miyim?"|Can I sit here?|I can sit here?|Do I can sit here?|Can + özne + fiil.
@emir|A1|Emir ve Rica Cümleleri|Imperatives & Let's
T Emir cümlesi özne olmadan yalın fiille başlar: Open the door. Olumsuzu Don't ile yapılır: Don't run.
T Let's + fiil "hadi ... yapalım" demektir. Please eklemek cümleyi kibarlaştırır.
N Talimat, yol tarifi, uyarı, davet ve öneri için kullanılır.
F Fiil + ... · Don't + fiil + ... · Let's + fiil
+ Turn left at the bank.|Bankadan sola dön.
+ Let's go to the cinema.|Hadi sinemaya gidelim.
- Don't touch that!|Ona dokunma!
- Let's not wait.|Beklemeyelim.
? Can you open the door, please?|Kapıyı açar mısınız lütfen?
G Come in and sit down.|İçeri gel ve otur.
G Don't forget your umbrella.|Şemsiyeni unutma.
H You open the door! (emir)|Open the door!|Emirde özne kullanılmaz.
H Not run!|Don't run!|Olumsuz emir: Don't + fiil.
Q ___ late!|Don't be|Not be|Don't are|Don't + be.
Q ___ have lunch together.|Let's|Let|Lets us|Öneri: Let's.
Q ___ your hands before dinner.|Wash|Washes|Washing|Yalın fiil.
Q "Sağa dön."|Turn right.|You right turn.|Turning right.|Yalın fiille başlar.
@nesne-zamir|A1|Nesne Zamirleri: Me / Him / Her|Object Pronouns
T Fiilden veya edattan sonra gelen zamirler değişir: I→me, you→you, he→him, she→her, it→it, we→us, they→them.
T Türkçedeki "-i, -e" hâl eklerinin (beni, bana, onu, ona) karşılığıdır; İngilizcede ikisi için aynı kelime kullanılır.
N Eylemden etkilenen kişiyi gösterir: "I love her" (onu seviyorum), "She loves me" (beni seviyor).
F Özne + fiil + me/you/him/her/it/us/them · edat + me/him/...
+ I love her.|Onu seviyorum.
+ She works with him.|Onunla (erkek) çalışıyor.
- They don't know us.|Bizi tanımıyorlar.
? Can you help me?|Bana yardım edebilir misin?
? Do you see them?|Onları görüyor musun?
G Call me tomorrow.|Beni yarın ara.
G This gift is for you.|Bu hediye senin için.
H I love she.|I love her.|Fiilden sonra nesne zamiri gelir.
H Come with we.|Come with us.|Edattan sonra nesne zamiri gelir.
Q That is Tom. I know ___.|him|he|his|Nesne: him.
Q Where are my shoes? I can't find ___.|them|they|it|Çoğul nesne: them.
Q Listen to ___!|me|I|my|Edattan sonra me.
Q ___ is my friend. I like ___.|She / her|Her / she|She / she|Özne she, nesne her.
@present-continuous|A1|Şimdiki Zaman|Present Continuous
T Konuşma anında olan veya bu aralar süren eylemler için: "Yemek yiyorum" = I am eating. İki parça gerekir: am/is/are + fiil-ing.
T -ing yazımı: make → making (e düşer), run → running (tek heceli, son ünsüz çift olur), lie → lying.
T Geniş zamanla farkı: I drink tea (alışkanlık) / I am drinking tea (şu an). know, like, want, need, love gibi durum fiilleri genelde -ing almaz.
N Eylemin şu an sürdüğünü vurgular. Türkçede "Biliyorum" deriz ama İngilizcede "I know" denir.
F + Özne + am/is/are + fiil-ing
F - Özne + am/is/are + not + fiil-ing
F ? Am/Is/Are + özne + fiil-ing ?
+ I am reading a book now.|Şu an kitap okuyorum.
+ They are playing in the garden.|Bahçede oynuyorlar.
- She isn't sleeping.|Uyumuyor.
- We aren't working today.|Bugün çalışmıyoruz.
? What are you doing?|Ne yapıyorsun?
? Is it raining?|Yağmur yağıyor mu?
G I'm waiting for the bus.|Otobüs bekliyorum.
G He is talking on the phone.|Telefonda konuşuyor.
H I reading a book.|I am reading a book.|am/is/are unutulmaz.
H I am knowing him.|I know him.|know durum fiilidir, -ing almaz.
Q Look! The baby ___.|is walking|walks|walking|Şu an: is + -ing.
Q They ___ dinner now.|are having|have|is having|they + are.
Q ___ you listening to me?|Are|Do|Is|Are + you + -ing.
Q I ___ your help.|need|am needing|needing|need durum fiili.
Q She usually ___ tea but today she ___ coffee.|drinks / is drinking|is drinking / drinks|drink / drinks|Alışkanlık / şu an.
@miktar|A1|Some / Any / Much / Many (Miktar)|Countable & Uncountable
T Sayılabilen isimler çoğul olur: apple → two apples. Sayılamayanlar çoğul olmaz: water, bread, money, rice, information, advice, furniture.
T some: olumlu cümlede ve teklifte (biraz, birkaç). any: olumsuz ve soruda (hiç). many + sayılabilen, much + sayılamayan (genelde olumsuz/soru). a lot of ikisiyle de olur.
T Sayılamayanları ölçüyle sayarız: a glass of water, two slices of bread, a piece of advice.
N Tam sayı vermeden miktar anlatmak için kullanılır.
F some (+) · any (- ?) · many + çoğul · much + sayılamayan · a lot of + ikisi
+ There is some milk in the fridge.|Buzdolabında biraz süt var.
+ She has a lot of friends.|Çok arkadaşı var.
- I don't have any money.|Hiç param yok.
- We don't have much time.|Çok zamanımız yok.
? Do you have any brothers?|Erkek kardeşin var mı?
? How much sugar do you want?|Ne kadar şeker istersin?
G Would you like some tea?|Biraz çay ister misin?
G I need a piece of advice.|Bir tavsiyeye ihtiyacım var.
H two breads|two loaves of bread|bread sayılamaz.
H I have much friends.|I have many friends.|friends sayılabilir: many.
Q There aren't ___ eggs.|any|some|much|Olumsuz: any.
Q How ___ water do you drink?|much|many|some|water sayılamaz.
Q I have ___ good news!|some|a|many|news sayılamaz: some.
Q Would you like ___ coffee?|some|any|many|Teklifte some.
`);
