/**
 * Proje: İnternet Programcılığı I - Sınav Testi Mantığı
 * Hazırlayan: İslam ERGÜN - DEVNANOTEK (NANOTEK)
 * Tarih: 2025-2026
 */

const questions = [
  {
    id: 1,
    text: "PHP'nin açılımı nedir?",
    code: null,
    correct: 'b',
    options: {
      a: "Programming Hypertext Pages",
      b: "PHP: Hypertext Preprocessor",
      c: "Personal Home Pages",
      d: "Processor Hypertext Protocol"
    },
    explain: "PHP aslında başlangıçta 'Personal Home Page' olarak adlandırılmıştı, ancak artık rekürsif kısaltma olan 'PHP: Hypertext Preprocessor' olarak geçmektedir."
  },
  {
    id: 2,
    text: "Aşağıdakilerden hangisi Frontend teknolojisi DEĞİLDİR?",
    code: null,
    correct: 'c',
    options: {
      a: "HTML",
      b: "CSS",
      c: "PHP",
      d: "JavaScript"
    },
    explain: "PHP bir backend (sunucu taraflı) teknolojisidir. HTML, CSS ve JavaScript ise tarayıcıda çalışan frontend teknolojileridir."
  },
  {
    id: 3,
    text: "PHP kodları nerede çalışır?",
    code: null,
    correct: 'd',
    options: {
      a: "Kullanıcının tarayıcısında",
      b: "İstemci (client) tarafında",
      c: "Hem sunucu hem tarayıcıda",
      d: "Sunucuda (server-side)"
    },
    explain: "PHP sunucu taraflı çalışır. Kullanıcının tarayıcısı yalnızca PHP'nin ürettiği HTML çıktısını görür. PHP kaynak kodunu asla göremez."
  },
  {
    id: 4,
    text: "XAMPP paketinin içinde aşağıdakilerden hangisi BULUNMAZ?",
    code: null,
    correct: 'a',
    options: {
      a: "Node.js",
      b: "Apache Web Sunucu",
      c: "MySQL",
      d: "phpMyAdmin"
    },
    explain: "XAMPP: Apache + PHP + MySQL + phpMyAdmin içerir. Node.js ayrı bir teknoloji olup XAMPP içinde yer almaz."
  },
  {
    id: 5,
    text: "Aşağıdaki PHP değişken tanımlamalarından hangisi DOĞRUDUR?",
    code: null,
    correct: 'b',
    options: {
      a: "$2sehir = 'Mardin';",
      b: "$sehir_2 = 'Mardin';",
      c: "$şehir = 'Mardin';",
      d: "$sehir? = 'Mardin';"
    },
    explain: "$sehir_2 doğrudur. $2sehir rakamla başladığı için, $şehir Türkçe karakter içerdiği için, $sehir? özel karakter içerdiği için hatalıdır."
  },
  {
    id: 6,
    text: "Aşağıdaki kodun çıktısı nedir?\n$a = 5;\necho ++$a;",
    code: "$a = 5;\necho ++$a;",
    correct: 'c',
    options: {
      a: "4",
      b: "5",
      c: "6",
      d: "Hata verir"
    },
    explain: "++$a prefix (ön ek) kullanımıdır. Önce $a değeri 1 artırılır (5+1=6), sonra ekrana yazılır. Çıktı: 6"
  },
  {
    id: 7,
    text: "echo ve print arasındaki temel fark nedir?",
    code: null,
    correct: 'a',
    options: {
      a: "print geriye 1 döndürür, echo döndürmez; print tek parametre alır",
      b: "echo daha yavaştır",
      c: "print HTML yazdıramaz",
      d: "echo parantezle kullanılamaz"
    },
    explain: "print her zaman 1 değerini döndürür ve yalnızca tek parametre alır. echo hiçbir değer döndürmez ve daha hızlıdır. Her ikisi de HTML içerebilir."
  },
  {
    id: 8,
    text: "PHP'de iki string'i birleştirmek için hangi operatör kullanılır?",
    code: null,
    correct: 'd',
    options: {
      a: "+",
      b: "&",
      c: ":::",
      d: "."
    },
    explain: "PHP'de string birleştirme için nokta (.) operatörü kullanılır. Örnek: 'Merhaba' . ' Dünya' → 'Merhaba Dünya'. JavaScript'teki + ile karıştırılmamalıdır!"
  },
  {
    id: 9,
    text: "isset() fonksiyonu ne zaman TRUE döndürür?",
    code: null,
    correct: 'b',
    options: {
      a: "Değişken null ise",
      b: "Değişken tanımlı ve null değilse",
      c: "Değişken boş string ise",
      d: "Her zaman true döner"
    },
    explain: "isset() bir değişken tanımlı VE null değilse true döndürür. Değişken null ise veya hiç tanımlanmamışsa false döner."
  },
  {
    id: 10,
    text: "Aşağıdaki kodun çıktısı ne olur?\n$a = 10; $b = 5;\n$sonuc = ($a > $b) ? 'Büyük' : 'Küçük';\necho $sonuc;",
    code: "$a = 10; $b = 5;\n$sonuc = ($a > $b) ? 'Büyük' : 'Küçük';\necho $sonuc;",
    correct: 'c',
    options: {
      a: "Küçük",
      b: "Hata",
      c: "Büyük",
      d: "true"
    },
    explain: "10 > 5 koşulu TRUE olduğu için ternary operatörün ? sonrasındaki 'Büyük' değeri $sonuc'a atanır ve ekrana yazılır."
  },
  {
    id: 11,
    text: "gettype() fonksiyonunun görevi nedir?",
    code: null,
    correct: 'a',
    options: {
      a: "Değişkenin veri tipini string olarak döndürür",
      b: "Değişkenin tipini değiştirir",
      c: "Değişkeni siler",
      d: "Değişkenin boyutunu döndürür"
    },
    explain: "gettype($x) fonksiyonu değişkenin tipini 'integer', 'string', 'float', 'boolean', 'array', 'null' gibi string değerler olarak döndürür."
  },
  {
    id: 12,
    text: "DNS'nin açılımı ve görevi nedir?",
    code: null,
    correct: 'd',
    options: {
      a: "Data Network Service — veri iletimi yapar",
      b: "Dynamic Name Server — IP dağıtır",
      c: "Domain Naming Standard — standart belirler",
      d: "Domain Name System — alan adlarını IP'ye çevirir"
    },
    explain: "DNS (Domain Name System = Alan Adı Sistemi), 'artuklu.edu.tr' gibi alan adlarının hangi IP adresine karşılık geldiğini yöneten global sistemdir. Bu sistem içinde çalışan sunuculara DNS Server (Name Server) denir. İnternet'in 'telefon rehberi' gibi çalışır."
  },
  {
    id: 13,
    text: "Aşağıdaki PHP sabiti tanımlamalarından hangisi DOĞRUDUR?",
    code: null,
    correct: 'b',
    options: {
      a: "$PI = 3.14;",
      b: "define('PI', 3.14);",
      c: "const $PI = 3.14;",
      d: "sabit PI = 3.14;"
    },
    explain: "Sabit tanımlamak için define('SABİT_ADI', değer) kullanılır. Sabitlerin önünde $ işareti olmaz. PHP 7+ ile class içinde const kullanılabilir, ancak $ olmadan."
  },
  {
    id: 14,
    text: "empty() fonksiyonu hangi durumda TRUE döndürür?",
    code: null,
    correct: 'c',
    options: {
      a: "Değişken 42 (tam sayı) ise",
      b: "Değişken 'PHP' (metin) ise",
      c: "Değişken '' (boş string) veya 0 ise",
      d: "Değişken 3.14 (ondalık) ise"
    },
    explain: "empty() şu durumlarda TRUE döner: boş string \"\", 0, \"0\", false, null, boş dizi. Değişken dolu ve sıfır dışı bir değerse FALSE döner."
  },
  {
    id: 15,
    text: "Aşağıdaki PHP kodunda hangi hata vardır?\n$a = 5;\nprintf $a++;",
    code: "$a = 5;\nprintf $a++;",
    correct: 'a',
    options: {
      a: "printf değil echo kullanılmalı; printf farklı amaçla kullanılır",
      b: "$a++ yerine ++$a yazılmalı",
      c: "$a = 5 hatalı, 5 atanmaz",
      d: "Hiç hata yok, çalışır"
    },
    explain: "PHP'de ekrana yazdırmak için echo veya print kullanılır. printf ise C dilinden gelen, biçimlendirilmiş çıktı için kullanılan farklı bir fonksiyondur ve slayttaki kullanım hatalıdır."
  },
  {
    id: 16,
    text: "settype($x, 'integer') komutu ne yapar?",
    code: null,
    correct: 'b',
    options: {
      a: "$x'in değerini siler",
      b: "$x değişkeninin tipini tam sayıya dönüştürür",
      c: "$x'in değerini integer ile çarpar",
      d: "Yeni bir integer değişken oluşturur"
    },
    explain: "settype() ikinci parametrede belirtilen tipe dönüşüm yapar. settype($x, 'integer') ile $x bir string veya float olsa bile integer'a çevrilir."
  },
  {
    id: 17,
    text: "FTP ne için kullanılır?",
    code: null,
    correct: 'c',
    options: {
      a: "Veritabanı sorguları çalıştırmak için",
      b: "Web sayfasının görüntülenmesi için",
      c: "İnternet üzerinden dosya aktarımı için",
      d: "PHP kodlarının derlenmesi için"
    },
    explain: "FTP (File Transfer Protocol), İnternet üzerinden dosya yükleme ve indirme işlemleri için kullanılan protokoldür. FileZilla gibi programlarla web sunucusuna dosya yüklenir."
  },
  {
    id: 18,
    text: "if(!isset($sifre)) ifadesi hangi ifadeyle AYNI anlama gelir?",
    code: null,
    correct: 'd',
    options: {
      a: "if(isset($sifre))",
      b: "if(!empty($sifre))",
      c: "if(is_integer($sifre))",
      d: "if(empty($sifre))"
    },
    explain: "! (ünlem) işareti 'tersi' anlamındadır. Slayttaki basitleştirilmiş kural olarak if(!isset()) \u2248 if(empty()) gösterilir. Ancak teknik olarak bunlar her durumda aynı değildir: $x = 0 olduğunda isset($x)=true ama empty($x)=true olur, yani !isset($x)=false iken empty($x)=true olur. empty() \u00e7ok daha geniş kapsamlıdır."
  },
  {
    id: 19,
    text: "Aşağıdaki kodun çıktısı nedir?\n$a = 5;\necho $a++;",
    code: "$a = 5;\necho $a++;",
    correct: 'a',
    options: {
      a: "5",
      b: "6",
      c: "4",
      d: "Hata verir"
    },
    explain: "$a++ postfix (son ek) kullanımıdır. Önce mevcut değer (5) ekrana yazılır, sonra $a değeri 1 artırılır (6 olur). Ekran çıktısı: 5"
  },
  {
    id: 20,
    text: "Bir değişkenin hem değerinin hem de tipinin eşit olduğunu kontrol etmek için hangi operatör kullanılır?",
    code: null,
    correct: 'b',
    options: {
      a: "== (çift eşittir)",
      b: "=== (üç eşittir)",
      c: "= (tek eşittir)",
      d: "!= (eşit değil)"
    },
    explain: "== sadece değeri karşılaştırır (\"5\" == 5 → true). === hem değeri hem tipi karşılaştırır (\"5\" === 5 → false çünkü biri string, biri integer). Slaytta belirtilmemiş ama sınavda çıkabilir!"
  }
];

let timerInterval;
let timeLeft = 25 * 60; // 25 dakika
let submitted = false;
const answers = {};

$(document).ready(function() {
    startExam();
});

function startExam() {
    renderQuestions();
    renderQNav();
    startTimer();
    setupMobileHooks();
}

/**
 * Soruları ekrana basar
 */
function renderQuestions() {
  const wrap = $('#questionsWrap');
  wrap.empty();

  questions.forEach((q, idx) => {
    const letters = ['a', 'b', 'c', 'd'];
    let optsHTML = '';
    
    letters.forEach(letter => {
      optsHTML += `
        <label class="option-label" id="opt_${q.id}_${letter}" onclick="selectOption(${q.id}, '${letter}')">
          <input type="radio" name="q${q.id}" value="${letter}">
          <span class="opt-letter">${letter.toUpperCase()}</span>
          <span class="opt-text">${q.options[letter]}</span>
        </label>`;
    });

    const codeSection = q.code ? `<div class="q-code">${q.code}</div>` : '';

    const card = `
      <div class="q-card" id="qcard_${q.id}">
        <div class="q-header">
          <span class="q-num-badge">Soru ${idx+1}</span>
          <span class="q-text">${q.text.replace(/\n/g, '<br>')}</span>
        </div>
        ${codeSection}
        <div class="options">${optsHTML}</div>
        <div class="explain-box" id="explain_${q.id}">
          <strong><i class="fa-solid fa-circle-info me-1"></i>Açıklama:</strong> ${q.explain}
        </div>
      </div>`;
    
    wrap.append(card);
  });
}

/**
 * Yan taraftaki soru navigasyon noktalarını oluşturur
 */
function renderQNav() {
  const nav = $('#qNav');
  nav.empty();
  questions.forEach((q, idx) => {
    nav.append(`<div class="q-dot" id="qdot_${q.id}" onclick="scrollToSoru(${q.id})">${idx + 1}</div>`);
  });
}

/**
 * Belirli bir soruya yumuşak kaydırma yapar
 */
function scrollToSoru(id) {
  const el = $('#qcard_' + id);
  if (el.length) {
    $('html, body').animate({
      scrollTop: el.offset().top - 100
    }, 500);
  }
}

/**
 * Şık seçimi işlemi
 */
function selectOption(qId, letter) {
  if (submitted) return;
  answers[qId] = letter;

  // Görsel güncelleme
  $(`#qcard_${qId} .option-label`).removeClass('selected');
  $(`#opt_${qId}_${letter}`).addClass('selected');
  $(`#qcard_${qId}`).addClass('answered');

  // Navigasyon noktasını doldur
  $('#qdot_' + qId).addClass('filled');

  hesaplaIlerleme();
}

/**
 * Kaç soru çözüldüğünü hesaplar
 */
function hesaplaIlerleme() {
  const answered = Object.keys(answers).length;
  const pct = (answered / questions.length) * 100;
  $('#progressBar').css('width', pct + '%');
  $('#progressText').text(`${answered} / ${questions.length} cevaplandı`);
}

/**
 * Geri sayım sayacını başlatır
 */
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    
    $('#timerDisplay').text(
      String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')
    );

    if (timeLeft <= 120) $('#timerBadge').addClass('danger');
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitTest(true);
    }
  }, 1000);
}

/**
 * Testi bitirir ve sonuçları gösterir
 */
function submitTest(forced = false) {
  if (submitted) return;

  const unansweredCount = questions.length - Object.keys(answers).length;
  if (!forced && unansweredCount > 0) {
    $('#warnBox').show();
    // Tam bitirmeden önce uyarı veriyoruz ama engel değiliz
  } else {
      $('#warnBox').hide();
  }

  submitted = true;
  clearInterval(timerInterval);
  $('#submitBtn').prop('disabled', true);

  let correctTotal = 0, wrongTotal = 0, emptyTotal = 0;

  questions.forEach(q => {
    const chosen = answers[q.id];
    const dot = $('#qdot_' + q.id);
    const explainBox = $('#explain_' + q.id);

    // Doğru şıkkı her zaman belirgin yap
    $(`#opt_${q.id}_${q.correct}`).addClass('correct-reveal');

    if (!chosen) {
      emptyTotal++;
      dot.removeClass('filled').addClass('wrong-dot');
    } else if (chosen === q.correct) {
      correctTotal++;
      $(`#opt_${q.id}_${chosen}`).removeClass('selected').addClass('correct-ans');
      dot.removeClass('filled').addClass('correct-dot');
    } else {
      wrongTotal++;
      $(`#opt_${q.id}_${chosen}`).removeClass('selected').addClass('wrong-ans');
      dot.removeClass('filled').addClass('wrong-dot');
    }

    explainBox.show();
  });

  gosterSonucPaneli(correctTotal, wrongTotal, emptyTotal);
}

/**
 * Final skorunu ve başarı durumunu gösterir
 */
function gosterSonucPaneli(c, w, e) {
  const score = c * 5;
  const pct = (c / questions.length) * 100;

  $('#scoreNum').text(score);
  $('#correctCount').text(c);
  $('#wrongCount').text(w);
  $('#emptyCount').text(e);

  let stateCls = 'bad', title = '⚠️ Daha Çok Çalış', subMsg = 'Konuları tekrar gözden geçirmelisin.';
  
  if (pct >= 85) {
      stateCls = 'great'; title = '🎉 Tebrikler!'; subMsg = 'Harika bir sonuç! Konuya tamamen hakimsin.';
  } else if (pct >= 70) {
      stateCls = 'good'; title = '👍 İyi İş!'; subMsg = 'Gayet başarılı. Birkaç ufak eksiğin var.';
  } else if (pct >= 50) {
      stateCls = 'medium'; title = '📚 Orta Seviye'; subMsg = 'Biraz daha çalışarak puanını yükseltebilirsin.';
  }

  const deg = (pct / 100 * 360) + 'deg';
  const circle = $('#scoreCircle');
  circle.attr('class', 'score-circle ' + stateCls);
  circle.css('--pct', deg);
  
  $('#scoreTitle').text(title);
  $('#scoreSub').text(subMsg);

  $('#scorePanel').fadeIn().css('display', 'block');
  $('html, body').animate({ scrollTop: $('#scorePanel').offset().top - 100 }, 800);
}

/**
 * Mobil cihazlar için ek iyileştirmeler
 */
function setupMobileHooks() {
    const overlay = $('#sidebarOverlay');
    
    // Test sayfasında sidebar yok ama overlay tıklanırsa (eğer bir şekilde açılırsa) kapat
    overlay.on('click', function() {
        overlay.removeClass('show');
        $('body').removeClass('overflow-hidden');
    });
}

function retryTest() {
    location.reload();
}
