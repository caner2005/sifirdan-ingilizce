// @id|kategori|başlık|seviye   satır: Kişi|İngilizce|Türkçe   * anahtar kalıp|Türkçe
ADD_DIALOGS(String.raw`
@tanisma|Tanışma ve selamlaşma|Kursta ilk gün|A1
Ali|Hello! My name is Ali. What's your name?|Merhaba! Benim adım Ali. Senin adın ne?
Emma|Hi, Ali. I'm Emma. Nice to meet you.|Selam Ali. Ben Emma. Tanıştığıma memnun oldum.
Ali|Nice to meet you too. Where are you from?|Ben de memnun oldum. Nerelisin?
Emma|I'm from England. And you?|İngiltereliyim. Ya sen?
Ali|I'm from Turkey. Are you a student?|Türkiyeliyim. Öğrenci misin?
Emma|No, I'm not. I'm a teacher.|Hayır, değilim. Öğretmenim.
Ali|That's great! See you in class.|Harika! Derste görüşürüz.
* Where are you from?|Nerelisin?
* Nice to meet you too.|Ben de memnun oldum.
@selam2|Tanışma ve selamlaşma|Eski bir arkadaşa rastlamak|A2
Mert|Hey Sarah! Long time no see. How have you been?|Selam Sarah! Görüşmeyeli uzun zaman oldu. Nasılsın?
Sarah|Hi Mert! I've been really busy, but I'm fine. And you?|Selam Mert! Çok yoğundum ama iyiyim. Ya sen?
Mert|Not bad, thanks. Do you still live here?|Fena değil, sağ ol. Hâlâ burada mı yaşıyorsun?
Sarah|No, I moved to Izmir last year.|Hayır, geçen yıl İzmir'e taşındım.
Mert|Really? We should have coffee and catch up.|Gerçekten mi? Kahve içip hasret giderelim.
Sarah|I'd love to. Let me give you my number.|Çok isterim. Sana numaramı vereyim.
* How have you been?|Görüşmeyeli nasılsın?
* We should catch up.|Hasret gidermeliyiz.
@kendini-tanit|Kendini tanıtma|Kendini tanıtma|A1
Teacher|Can you tell us about yourself, please?|Bize kendinden bahseder misin lütfen?
Zeynep|Of course. My name is Zeynep and I'm twenty-five years old.|Tabii. Adım Zeynep, yirmi beş yaşındayım.
Zeynep|I live in Bursa with my family.|Bursa'da ailemle yaşıyorum.
Teacher|What do you do?|Ne iş yapıyorsun?
Zeynep|I'm a nurse. I work at a hospital.|Hemşireyim. Bir hastanede çalışıyorum.
Teacher|What do you do in your free time?|Boş zamanlarında ne yaparsın?
Zeynep|I like reading and cooking.|Okumayı ve yemek yapmayı severim.
* What do you do?|Ne iş yaparsın?
* In my free time, I like reading.|Boş zamanımda okumayı severim.
@soru-sorma|Birine soru sorma|Kibarca bir şey sormak|A2
Tourist|Excuse me, could you help me?|Affedersiniz, yardım edebilir misiniz?
Woman|Sure. What do you need?|Tabii. Neye ihtiyacınız var?
Tourist|What time does the museum open?|Müze saat kaçta açılıyor?
Woman|I think it opens at ten.|Sanırım onda açılıyor.
Tourist|Sorry, could you say that again, please?|Pardon, tekrar söyler misiniz lütfen?
Woman|It opens at ten o'clock.|Saat onda açılıyor.
Tourist|Thank you so much.|Çok teşekkür ederim.
Woman|No problem. Have a nice day!|Rica ederim. İyi günler!
* Could you say that again, please?|Tekrar söyler misiniz lütfen?
* Could you help me?|Bana yardım edebilir misiniz?
@restoran|Restoranda konuşma|Yemek siparişi|A1
Waiter|Good evening. A table for two?|İyi akşamlar. İki kişilik masa mı?
Customer|Yes, please. Can we see the menu?|Evet lütfen. Menüyü görebilir miyiz?
Waiter|Here you are. Are you ready to order?|Buyurun. Sipariş vermeye hazır mısınız?
Customer|Yes. I would like the chicken and a salad.|Evet. Tavuk ve salata rica ediyorum.
Waiter|Anything to drink?|İçecek bir şey?
Customer|A bottle of water, please.|Bir şişe su lütfen.
Customer|Excuse me, can we have the bill, please?|Affedersiniz, hesabı alabilir miyiz lütfen?
* I would like the chicken.|Tavuk rica ediyorum.
* Can we have the bill, please?|Hesabı alabilir miyiz lütfen?
@restoran2|Restoranda konuşma|Bir sorunu bildirmek|B1
Customer|Excuse me, I'm afraid there's a problem with my order.|Affedersiniz, korkarım siparişimde bir sorun var.
Waiter|I'm sorry to hear that. What's wrong?|Bunu duyduğuma üzüldüm. Sorun nedir?
Customer|I asked for the fish, but this is chicken.|Balık istemiştim ama bu tavuk.
Waiter|I'm terribly sorry. I'll change it right away.|Çok özür dilerim. Hemen değiştireceğim.
Customer|Also, does the sauce contain nuts? I'm allergic.|Ayrıca sosta kuruyemiş var mı? Alerjim var.
Waiter|No, it doesn't. Your dessert is on us tonight.|Hayır, yok. Bu akşam tatlınız bizden.
* I'm afraid there's a problem with my order.|Korkarım siparişimde bir sorun var.
* I'm allergic to nuts.|Kuruyemişe alerjim var.
@alisveris|Alışveriş yapma|Kıyafet almak|A2
Assistant|Hello, can I help you?|Merhaba, yardımcı olabilir miyim?
Customer|Yes, I'm looking for a jacket.|Evet, bir ceket arıyorum.
Assistant|What size are you?|Kaç beden giyiyorsunuz?
Customer|Medium. Can I try this on?|Medium. Bunu deneyebilir miyim?
Assistant|Of course. The fitting room is over there.|Tabii. Deneme kabini orada.
Customer|It fits well. How much is it?|Tam oldu. Ne kadar?
Assistant|It's forty dollars. Cash or card?|Kırk dolar. Nakit mi kart mı?
Customer|Card, please.|Kart lütfen.
* I'm looking for a jacket.|Bir ceket arıyorum.
* Can I try this on?|Bunu deneyebilir miyim?
@iade|Alışveriş yapma|Ürün iade etmek|B1
Customer|Hi, I'd like to return these headphones.|Merhaba, bu kulaklığı iade etmek istiyorum.
Assistant|Is there something wrong with them?|Bir sorunu mu var?
Customer|Yes, the left side doesn't work.|Evet, sol tarafı çalışmıyor.
Assistant|Do you have the receipt?|Fişiniz var mı?
Customer|Here it is. I bought them last week.|Buyurun. Geçen hafta almıştım.
Assistant|Would you like a refund or an exchange?|Para iadesi mi, değişim mi istersiniz?
Customer|A refund, please.|Para iadesi lütfen.
* I'd like to return this.|Bunu iade etmek istiyorum.
* Would you like a refund?|Para iadesi ister misiniz?
@yol|Yol tarifi alma|İstasyon nerede?|A1
Man|Excuse me, where is the train station?|Affedersiniz, tren istasyonu nerede?
Woman|Go straight and turn left at the bank.|Düz gidin ve bankadan sola dönün.
Man|Is it far from here?|Buradan uzak mı?
Woman|No, it's five minutes on foot.|Hayır, yürüyerek beş dakika.
Man|Is it next to the park?|Parkın yanında mı?
Woman|Yes, it's opposite the park.|Evet, parkın karşısında.
Man|Thank you very much.|Çok teşekkür ederim.
* Go straight and turn left.|Düz gidin ve sola dönün.
* Is it far from here?|Buradan uzak mı?
@havaalani|Havaalanında konuşma|Uçuş işlemleri|A2
Agent|Good morning. Your passport, please.|Günaydın. Pasaportunuz lütfen.
Passenger|Here you are.|Buyurun.
Agent|How many bags are you checking in?|Kaç bavul teslim edeceksiniz?
Passenger|Just one. Can I have a window seat?|Yalnızca bir. Pencere kenarı alabilir miyim?
Agent|Certainly. Here is your boarding pass.|Elbette. İşte biniş kartınız.
Passenger|Which gate is it?|Hangi kapı?
Agent|Gate twelve. Boarding starts at nine thirty.|On iki numaralı kapı. Uçağa alım dokuz buçukta başlıyor.
* Can I have a window seat?|Pencere kenarı alabilir miyim?
* Which gate is it?|Hangi kapı?
@pasaport|Havaalanında konuşma|Pasaport kontrolü|B1
Officer|What is the purpose of your visit?|Ziyaretinizin amacı nedir?
Traveler|I'm here on holiday.|Tatil için buradayım.
Officer|How long are you going to stay?|Ne kadar kalacaksınız?
Traveler|For ten days.|On gün.
Officer|Where will you be staying?|Nerede kalacaksınız?
Traveler|At a hotel in the city center. Here is my reservation.|Şehir merkezinde bir otelde. İşte rezervasyonum.
Officer|Thank you. Enjoy your stay.|Teşekkürler. İyi tatiller.
* What is the purpose of your visit?|Ziyaretinizin amacı nedir?
* I'm here on holiday.|Tatil için buradayım.
@otel|Otelde konuşma|Otele giriş|A2
Receptionist|Welcome! Do you have a reservation?|Hoş geldiniz! Rezervasyonunuz var mı?
Guest|Yes, a double room for three nights.|Evet, üç gecelik çift kişilik oda.
Receptionist|Could you fill in this form, please?|Bu formu doldurur musunuz lütfen?
Guest|Sure. Is breakfast included?|Tabii. Kahvaltı dahil mi?
Receptionist|Yes, it's served from seven to ten.|Evet, yediden ona kadar veriliyor.
Guest|What's the Wi-Fi password?|Wi-Fi şifresi nedir?
Receptionist|It's on your key card. Your room is on the third floor.|Oda kartınızda yazıyor. Odanız üçüncü katta.
* Is breakfast included?|Kahvaltı dahil mi?
* What's the Wi-Fi password?|Wi-Fi şifresi nedir?
@otel-sorun|Otelde konuşma|Odada sorun|B1
Guest|Hello, I'm calling from room 305. The air conditioning isn't working.|Merhaba, 305 numaralı odadan arıyorum. Klima çalışmıyor.
Receptionist|I'm sorry about that. I'll send someone up.|Bunun için üzgünüm. Birini gönderiyorum.
Guest|How long will it take?|Ne kadar sürer?
Receptionist|About fifteen minutes. If we can't fix it, we'll move you to another room.|Yaklaşık on beş dakika. Tamir edemezsek sizi başka odaya alırız.
Guest|That would be great. Could I also have some extra towels?|Çok iyi olur. Fazladan havlu da alabilir miyim?
Receptionist|Of course, right away.|Tabii, hemen.
* The air conditioning isn't working.|Klima çalışmıyor.
* Could I have some extra towels?|Fazladan havlu alabilir miyim?
@telefon|Telefon görüşmeleri|Not bırakmak|A2
Receptionist|Good morning, Star Travel. How can I help you?|Günaydın, Star Travel. Nasıl yardımcı olabilirim?
Caller|Hello, this is Can Demir. Can I speak to Ms. Lee?|Merhaba, ben Can Demir. Bayan Lee ile görüşebilir miyim?
Receptionist|I'm afraid she's in a meeting. Can I take a message?|Korkarım toplantıda. Not alabilir miyim?
Caller|Yes, please. Could you ask her to call me back?|Evet lütfen. Beni geri aramasını söyler misiniz?
Receptionist|Sure. What's your number?|Tabii. Numaranız nedir?
Caller|It's 555 0142.|555 0142.
Receptionist|Thank you. I'll give her the message.|Teşekkürler. Notunuzu ileteceğim.
* Can I speak to Ms. Lee?|Bayan Lee ile görüşebilir miyim?
* Could you ask her to call me back?|Beni geri aramasını söyler misiniz?
@randevu|Telefon görüşmeleri|Doktor randevusu almak|A2
Patient|Hello, I'd like to make an appointment with the doctor.|Merhaba, doktordan randevu almak istiyorum.
Assistant|What seems to be the problem?|Şikâyetiniz nedir?
Patient|I have a sore throat and a fever.|Boğazım ağrıyor ve ateşim var.
Assistant|Can you come tomorrow at eleven?|Yarın on birde gelebilir misiniz?
Patient|Do you have anything earlier?|Daha erken bir saat var mı?
Assistant|Yes, nine fifteen is free.|Evet, dokuz on beş boş.
Patient|Perfect. Thank you.|Harika. Teşekkürler.
* I'd like to make an appointment.|Randevu almak istiyorum.
* I have a sore throat.|Boğazım ağrıyor.
@is-gorusmesi|İş görüşmeleri|İş mülakatı|B1
Interviewer|Thank you for coming. Could you tell me about yourself?|Geldiğiniz için teşekkürler. Kendinizden bahseder misiniz?
Candidate|I have been working in sales for five years.|Beş yıldır satış alanında çalışıyorum.
Interviewer|Why do you want to work here?|Neden burada çalışmak istiyorsunuz?
Candidate|Your company has a great reputation, and I want to develop my skills.|Şirketinizin itibarı çok iyi ve becerilerimi geliştirmek istiyorum.
Interviewer|What are your strengths?|Güçlü yönleriniz neler?
Candidate|I'm organized and I work well in a team.|Düzenliyim ve ekip içinde iyi çalışırım.
Interviewer|Do you have any questions for us?|Bize sormak istediğiniz bir şey var mı?
Candidate|Yes. What would a typical day look like?|Evet. Tipik bir gün nasıl geçer?
* I have been working in sales for five years.|Beş yıldır satışta çalışıyorum.
* I work well in a team.|Ekip içinde iyi çalışırım.
@toplanti|İş görüşmeleri|Toplantıda fikir belirtmek|B2
Manager|Let's get started. What are your thoughts on the new campaign?|Başlayalım. Yeni kampanya hakkında ne düşünüyorsunuz?
Deniz|I think it's promising. However, the budget seems a bit tight.|Bence umut verici. Ancak bütçe biraz kısıtlı görünüyor.
Laura|I see your point, but we could cut costs on printing.|Seni anlıyorum ama baskı maliyetlerini azaltabiliriz.
Manager|Good idea. Would that affect the deadline?|İyi fikir. Bu, teslim tarihini etkiler mi?
Deniz|Not if we decide by Friday.|Cumaya kadar karar verirsek etkilemez.
Manager|Right. Let's sum up and assign the tasks.|Tamam. Özetleyip görevleri dağıtalım.
* I see your point, but...|Seni anlıyorum ama...
* Let's sum up.|Özetleyelim.
@sohbet|Günlük sohbetler|Hafta sonu planı|A2
Ece|What are you doing this weekend?|Bu hafta sonu ne yapıyorsun?
Tom|Nothing special. Why?|Özel bir şey yok. Neden?
Ece|We're going to have a picnic. Do you want to come?|Piknik yapacağız. Gelmek ister misin?
Tom|That sounds great! What should I bring?|Kulağa harika geliyor! Ne getireyim?
Ece|Maybe some fruit. We're meeting at eleven.|Belki biraz meyve. On birde buluşuyoruz.
Tom|Perfect. What if it rains?|Süper. Ya yağmur yağarsa?
Ece|Then we'll go to the cinema.|O zaman sinemaya gideriz.
* What are you doing this weekend?|Bu hafta sonu ne yapıyorsun?
* That sounds great!|Kulağa harika geliyor!
@komsu|Günlük sohbetler|Komşuyla hava sohbeti|A1
Mrs. Hill|Good morning! It's a beautiful day, isn't it?|Günaydın! Çok güzel bir gün, değil mi?
Kemal|Yes, it's very sunny. How are you?|Evet, çok güneşli. Nasılsınız?
Mrs. Hill|I'm fine, thank you. How is your family?|İyiyim, teşekkürler. Ailen nasıl?
Kemal|They are well. My son is at school.|İyiler. Oğlum okulda.
Mrs. Hill|Would you like some tea?|Biraz çay ister misin?
Kemal|Thank you, but I have to go to work.|Teşekkürler ama işe gitmem gerek.
* How is your family?|Ailen nasıl?
* Thank you, but I have to go.|Teşekkürler ama gitmem gerek.
@fikir|Günlük sohbetler|Fikir tartışması|C1
Maya|Honestly, I think social media does more harm than good.|Dürüst olmak gerekirse sosyal medyanın zararı yararından çok bence.
Jack|I wouldn't go that far. It has brought people together in many ways.|O kadar ileri gitmezdim. İnsanları birçok açıdan bir araya getirdi.
Maya|To some extent, yes. But what about privacy?|Bir ölçüde evet. Ama ya gizlilik?
Jack|Fair enough. Having said that, users can control what they share.|Haklısın. Bununla birlikte kullanıcılar ne paylaştıklarını kontrol edebilir.
Maya|In theory. In practice, hardly anyone reads the terms.|Teoride. Pratikte koşulları neredeyse kimse okumuyor.
Jack|I suppose we'll have to agree to disagree.|Sanırım farklı düşündüğümüzü kabul edeceğiz.
* I wouldn't go that far.|O kadar ileri gitmezdim.
* Let's agree to disagree.|Farklı düşündüğümüzü kabul edelim.
@acil|Birine soru sorma|Acil durumda yardım istemek|B1
Caller|Hello, I need an ambulance. There has been an accident.|Merhaba, ambulansa ihtiyacım var. Bir kaza oldu.
Operator|Where are you, please?|Neredesiniz?
Caller|On Park Street, in front of the library.|Park Caddesi'nde, kütüphanenin önünde.
Operator|Is anyone injured?|Yaralı var mı?
Caller|Yes, a man has hurt his leg. He can't walk.|Evet, bir adam bacağını yaraladı. Yürüyemiyor.
Operator|Stay with him. Help is on the way.|Yanında kalın. Yardım yolda.
* There has been an accident.|Bir kaza oldu.
* I need an ambulance.|Ambulansa ihtiyacım var.
`);
