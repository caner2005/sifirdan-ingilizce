// "Cümleyi büyüt" oyununun cümleleri. Her satır, bir öncekine TEK parça ekler (dogrula.sh denetler).
ADD_LADDERS(String.raw`
@A1|Aile ve sıfat|Sıfat isimden önce gelir.
I have a sister.|Bir kız kardeşim var.
I have a little sister.|Küçük bir kız kardeşim var.
I have a little sister at home.|Evde küçük bir kız kardeşim var.
@A1|Her gün ne yapar?|he/she/it ile fiile -s gelir.
She reads.|O okur.
She reads books.|O kitap okur.
She reads English books.|O İngilizce kitaplar okur.
She reads English books in the evening.|O akşamları İngilizce kitaplar okur.
@A1|Okula gitmek|Araç "by" ile söylenir.
We go to school.|Okula gideriz.
We go to school by bus.|Okula otobüsle gideriz.
We go to school by bus every day.|Her gün okula otobüsle gideriz.
We always go to school by bus every day.|Her gün okula hep otobüsle gideriz.
@A1|Nerede?|in içinde, on üstünde, under altında.
There is a cat.|Bir kedi var.
There is a black cat.|Siyah bir kedi var.
There is a black cat under the table.|Masanın altında siyah bir kedi var.
There is a black cat under the table in the kitchen.|Mutfaktaki masanın altında siyah bir kedi var.
@A1|Yapabilmek|can + yalın fiil.
I can swim.|Yüzebilirim.
I can swim well.|İyi yüzebilirim.
I can swim well in the sea.|Denizde iyi yüzebilirim.
@A1|Şu anda|am/is/are + fiil-ing.
They are playing.|Oynuyorlar.
They are playing football.|Futbol oynuyorlar.
They are playing football in the park.|Parkta futbol oynuyorlar.
They are playing football in the park now.|Şimdi parkta futbol oynuyorlar.
@A1|İstemek|want'tan sonra fiil gelirse to eklenir.
I want water.|Su istiyorum.
I want cold water.|Soğuk su istiyorum.
I want some cold water.|Biraz soğuk su istiyorum.
I want some cold water, please.|Biraz soğuk su istiyorum, lütfen.
@A1|Babanın işi|Meslekten önce a/an gelir.
My father is a doctor.|Babam doktor.
My father is a good doctor.|Babam iyi bir doktor.
My father is a very good doctor.|Babam çok iyi bir doktor.
My father is a very good doctor in this city.|Babam bu şehirde çok iyi bir doktor.
@A1|Soru büyüt|Soru yardımcı fiille başlar.
Do you work?|Çalışıyor musun?
Do you work here?|Burada mı çalışıyorsun?
Do you work here on Sundays?|Pazar günleri burada mı çalışıyorsun?
@A2|Dün ne oldu?|Geçmiş zamanda fiilin 2. hâli.
I lost my keys.|Anahtarlarımı kaybettim.
I lost my car keys.|Araba anahtarlarımı kaybettim.
I lost my car keys yesterday.|Dün araba anahtarlarımı kaybettim.
I lost my car keys at the station yesterday.|Dün istasyonda araba anahtarlarımı kaybettim.
@A2|Karşılaştır|Sıfat-er + than.
This phone is cheaper.|Bu telefon daha ucuz.
This phone is much cheaper.|Bu telefon çok daha ucuz.
This phone is much cheaper than mine.|Bu telefon benimkinden çok daha ucuz.
This new phone is much cheaper than mine.|Bu yeni telefon benimkinden çok daha ucuz.
@A2|Zorunluluk|have to + yalın fiil.
I have to work.|Çalışmak zorundayım.
I have to work late.|Geç saate kadar çalışmak zorundayım.
I have to work late tonight.|Bu akşam geç saate kadar çalışmak zorundayım.
I have to work late tonight because my boss is ill.|Patronum hasta olduğu için bu akşam geç saate kadar çalışmak zorundayım.
@A2|Tatil anısı|with birliktelik anlatır.
We stayed in a hotel.|Bir otelde kaldık.
We stayed in a small hotel.|Küçük bir otelde kaldık.
We stayed in a small hotel near the sea.|Denize yakın küçük bir otelde kaldık.
We stayed in a small hotel near the sea for a week.|Denize yakın küçük bir otelde bir hafta kaldık.
@A2|Amaç söyle|to + fiil "-mek için" demektir.
She went to the shop.|Dükkâna gitti.
She went to the shop to buy bread.|Ekmek almak için dükkâna gitti.
She went to the shop to buy some fresh bread.|Biraz taze ekmek almak için dükkâna gitti.
She quickly went to the shop to buy some fresh bread.|Biraz taze ekmek almak için hızlıca dükkâna gitti.
@A2|Kibar rica|Could you... kibar soru açar.
Could you help me?|Bana yardım edebilir misiniz?
Could you help me with my bags?|Çantalarımla ilgili bana yardım edebilir misiniz?
Could you help me with my heavy bags?|Ağır çantalarımla ilgili bana yardım edebilir misiniz?
Could you help me with my heavy bags, please?|Lütfen ağır çantalarımla ilgili bana yardım edebilir misiniz?
@A2|O sırada|was/were + fiil-ing.
I was sleeping.|Uyuyordum.
I was sleeping on the sofa.|Kanepede uyuyordum.
I was sleeping on the sofa when you called.|Sen aradığında kanepede uyuyordum.
I was sleeping on the sofa when you called me last night.|Dün gece beni aradığında kanepede uyuyordum.
@A2|Davet et|Would you like to + fiil.
Would you like to come?|Gelmek ister misin?
Would you like to come to my party?|Partime gelmek ister misin?
Would you like to come to my birthday party?|Doğum günü partime gelmek ister misin?
Would you like to come to my birthday party on Saturday?|Cumartesi günü doğum günü partime gelmek ister misin?
@A2|En iyisi|the + sıfat-est / the most.
It is the best restaurant.|En iyi restoran.
It is the best fish restaurant.|En iyi balık restoranı.
It is the best fish restaurant in the city.|Şehirdeki en iyi balık restoranı.
@B1|Deneyim|have/has + 3. hâl; tam zaman söylenmez.
I have visited London.|Londra'yı ziyaret ettim.
I have visited London twice.|Londra'yı iki kez ziyaret ettim.
I have already visited London twice.|Londra'yı şimdiden iki kez ziyaret ettim.
I have already visited London twice, but I want to go again.|Londra'yı şimdiden iki kez ziyaret ettim ama tekrar gitmek istiyorum.
@B1|Şeyi niteleyen cümle|that/which eşyayı niteler.
The book was great.|Kitap harikaydı.
The book that you gave me was great.|Bana verdiğin kitap harikaydı.
The book that you gave me for my birthday was great.|Doğum günüm için bana verdiğin kitap harikaydı.
The little book that you gave me for my birthday was great.|Doğum günüm için bana verdiğin küçük kitap harikaydı.
@B1|Süre anlat|have been + fiil-ing; for süre, since başlangıç.
I have been learning English.|İngilizce öğreniyorum.
I have been learning English for two years.|İki yıldır İngilizce öğreniyorum.
I have been learning English by myself for two years.|İki yıldır kendi kendime İngilizce öğreniyorum.
@B1|Edilgen|be + 3. hâl; yapan önemli değilse söylenmez.
The bridge was built.|Köprü inşa edildi.
The bridge was built in 1950.|Köprü 1950'de inşa edildi.
The old bridge was built in 1950.|Eski köprü 1950'de inşa edildi.
The old bridge was built in 1950 by a local company.|Eski köprü 1950'de yerel bir şirket tarafından inşa edildi.
@B1|Öğüt ver|should + yalın fiil.
You should rest.|Dinlenmelisin.
You should rest for a few days.|Birkaç gün dinlenmelisin.
You should rest at home for a few days.|Evde birkaç gün dinlenmelisin.
I think you should rest at home for a few days.|Bence evde birkaç gün dinlenmelisin.
@B1|Alışkanlık|used to: eskiden yapardım, artık değil.
I used to smoke.|Eskiden sigara içerdim.
I used to smoke a lot.|Eskiden çok sigara içerdim.
I used to smoke a lot when I was a student.|Öğrenciyken çok sigara içerdim.
@B1|Hayalî koşul|If + geçmiş, would + fiil.
I would travel.|Seyahat ederdim.
I would travel around the world.|Dünyayı gezerdim.
I would travel around the world if I had more money.|Daha çok param olsaydı dünyayı gezerdim.
I would travel around the world with you if I had more money.|Daha çok param olsaydı seninle dünyayı gezerdim.
@B1|Aktar|said (that) + bir zaman geri.
She said she was tired.|Yorgun olduğunu söyledi.
She said she was too tired.|Çok fazla yorgun olduğunu söyledi.
She said she was too tired to go out.|Dışarı çıkamayacak kadar yorgun olduğunu söyledi.
She said she was too tired to go out with us.|Bizimle dışarı çıkamayacak kadar yorgun olduğunu söyledi.
@B1|İşe başvur|interested in + isim/fiil-ing.
I am interested in the job.|İşle ilgileniyorum.
I am very interested in the job.|İşle çok ilgileniyorum.
I am very interested in the job that you advertised.|İlan verdiğiniz işle çok ilgileniyorum.
I am very interested in the job that you advertised last week.|Geçen hafta ilan verdiğiniz işle çok ilgileniyorum.
@B2|Kaçan fırsat|If + had + 3. hâl, would have + 3. hâl.
I would have called you.|Seni arardım.
I would have called you if I had known.|Bilseydim seni arardım.
I would have called you earlier if I had known.|Bilseydim seni daha erken arardım.
I would have called you earlier if I had known about the problem.|Sorunu bilseydim seni daha erken arardım.
@B2|Tahmin yürüt|must have + 3. hâl: kesin çıkarım.
He must have left.|Gitmiş olmalı.
He must have left the office.|Ofisten çıkmış olmalı.
He must have already left the office.|Ofisten çoktan çıkmış olmalı.
He must have already left the office because the lights are off.|Işıklar kapalı olduğuna göre ofisten çoktan çıkmış olmalı.
@B2|Kendin yapmayınca|have + nesne + 3. hâl: yaptırmak.
I had my car repaired.|Arabamı tamir ettirdim.
I had my old car repaired.|Eski arabamı tamir ettirdim.
I finally had my old car repaired.|Sonunda eski arabamı tamir ettirdim.
I finally had my old car repaired by a good mechanic.|Sonunda eski arabamı iyi bir tamirciye tamir ettirdim.
@B2|Rağmen|in spite of + isim.
The team won.|Takım kazandı.
The team won the match.|Takım maçı kazandı.
The team won the match in spite of the rain.|Takım yağmura rağmen maçı kazandı.
The young team won the match in spite of the rain.|Genç takım yağmura rağmen maçı kazandı.
@B2|Ek bilgi|, which önceki cümlenin tamamını niteler.
The train was late.|Tren gecikti.
The train was late again.|Tren yine gecikti.
The train was late again, which made everyone angry.|Tren yine gecikti, bu da herkesi kızdırdı.
The morning train was late again, which made everyone angry.|Sabah treni yine gecikti, bu da herkesi kızdırdı.
@B2|Keşke|wish + had + 3. hâl: geçmiş pişmanlık.
I wish I had studied.|Keşke çalışsaydım.
I wish I had studied harder.|Keşke daha çok çalışsaydım.
I wish I had studied harder for the exam.|Keşke sınava daha çok çalışsaydım.
@B2|Sonuç bildir|so ... that: o kadar ... ki.
The film was so boring.|Film çok sıkıcıydı.
The film was so boring that I fell asleep.|Film o kadar sıkıcıydı ki uyuyakaldım.
The film was so boring that I fell asleep after ten minutes.|Film o kadar sıkıcıydı ki on dakika sonra uyuyakaldım.
@C1|Cümleyi yumuşat|seem/appear to iddiayı yumuşatır.
The results support the theory.|Sonuçlar teoriyi destekliyor.
The early results support the theory.|İlk sonuçlar teoriyi destekliyor.
The early results strongly support the theory.|İlk sonuçlar teoriyi güçlü biçimde destekliyor.
The early results strongly support the theory that sleep improves memory.|İlk sonuçlar, uykunun hafızayı geliştirdiği teorisini güçlü biçimde destekliyor.
@C1|Vurgulu yapı|What ... is: asıl önemliyi öne çıkarır.
What matters is trust.|Önemli olan güvendir.
What really matters is trust.|Asıl önemli olan güvendir.
What really matters in a team is trust.|Bir takımda asıl önemli olan güvendir.
What really matters in a team is trust, not talent.|Bir takımda asıl önemli olan yetenek değil, güvendir.
@C1|Ortaç grubu|Özne aynıysa -ing ile başlanabilir.
She left the room.|Odadan çıktı.
She left the room without a word.|Tek kelime etmeden odadan çıktı.
Feeling insulted, she left the room without a word.|Kendini hakarete uğramış hissederek tek kelime etmeden odadan çıktı.
@C1|Resmî öneri|suggest that + yalın fiil.
I suggest that he resign.|İstifa etmesini öneririm.
I suggest that he resign immediately.|Derhâl istifa etmesini öneririm.
I strongly suggest that he resign immediately.|Derhâl istifa etmesini şiddetle öneririm.
@C2|Ölçülü eleştiri|Zıt bilgiyi araya sokarak dengele.
The plan is flawed.|Plan kusurlu.
The plan is deeply flawed.|Plan ciddi biçimde kusurlu.
The plan, however well intended, is deeply flawed.|Plan, ne kadar iyi niyetli olursa olsun, ciddi biçimde kusurlu.
@C2|Karşılaştırmalı artış|The + -er, the + -er.
The more I read, the less I know.|Ne kadar çok okursam o kadar az biliyorum.
The more I read, the less I seem to know.|Ne kadar çok okursam o kadar az biliyor gibiyim.
The more I read about history, the less I seem to know.|Tarih hakkında ne kadar çok okursam o kadar az biliyor gibiyim.
@C2|Araya giren yorum|Araya giren söz iki virgül arasında durur.
His silence was a confession.|Sessizliği bir itiraftı.
His silence was, in effect, a confession.|Sessizliği aslında bir itiraftı.
His silence was, in effect, a confession of guilt.|Sessizliği aslında bir suç itirafıydı.
His long silence was, in effect, a confession of guilt.|Uzun sessizliği aslında bir suç itirafıydı.
`);
