/**
 * Proje: İnternet Programcılığı I - Ders Notları Ana Sayfa Mantığı
 * Hazırlayan: İslam ERGÜN - DEVNANOTEK (NANOTEK)
 * Tarih: 2025-2026
 */

$(document).ready(function() {
    initMainPage();
});

function initMainPage() {
    setupScrollHandlers();
    setupActiveLinks();
    setupMobileMenu();
}

/**
 * Alıştırma sorularının açılıp kapanmasını sağlar
 */
function toggleQA(el) {
    const card = $(el).closest('.qa-card');
    const answer = card.find('.qa-a');
    const isOpen = $(el).hasClass('open');

    // Diğer açık olanları kapat (isteğe bağlı, slayt akışına göre)
    $('.qa-q.open').each(function() {
        $(this).removeClass('open');
        $(this).next('.qa-a').hide();
    });

    if (!isOpen) {
        $(el).addClass('open');
        answer.show();
    }
}

/**
 * Kod bloklarını kopyalama işlevi
 */
function copyCode(btn) {
    const codeBlock = $(btn).closest('.code-wrap').find('pre');
    const textToCopy = codeBlock.text();

    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = $(btn).text();
        $(btn).text('✓ Kopyalandı');
        
        const toast = $('#toastCopied');
        toast.addClass('show');

        setTimeout(() => {
            toast.removeClass('show');
            $(btn).text(originalText);
        }, 2000);
    }).catch(err => {
        console.error('Kopyalama hatası: ', err);
    });
}

/**
 * Yukarı çık butonu görünürlüğü
 */
function setupScrollHandlers() {
    $(window).on('scroll', function() {
        const scrollBtn = $('#scrollTop');
        if ($(window).scrollTop() > 400) {
            scrollBtn.css('display', 'flex');
        } else {
            scrollBtn.css('display', 'none');
        }
    });
}

/**
 * Kaydırma yaptıkça aktif bölümü yan menüde işaretler
 */
function setupActiveLinks() {
    const sections = $('.topic-section');
    const navLinks = $('.sidebar .nav-link');

    $(window).on('scroll', function() {
        let currentId = '';
        const scrollPos = $(window).scrollTop() + 100;

        sections.each(function() {
            const top = $(this).offset().top;
            if (scrollPos >= top) {
                currentId = $(this).attr('id');
            }
        });

        navLinks.each(function() {
            $(this).removeClass('active');
            if ($(this).attr('href') === '#' + currentId) {
                $(this).addClass('active');
            }
        });
    });
}

/**
 * Mobil menü açılış/kapanış kontrolü
 */
function setupMobileMenu() {
    const menuBtn = $('#menu-toggle');
    const sidebar = $('.sidebar');
    const overlay = $('#sidebarOverlay');
    const navLinks = $('.sidebar .nav-link');

    function toggleMenu() {
        sidebar.toggleClass('show');
        overlay.toggleClass('show');
        $('body').toggleClass('overflow-hidden');
    }

    menuBtn.on('click', toggleMenu);
    overlay.on('click', toggleMenu);

    // Linke tıklandığında menüyü kapat (mobilde)
    navLinks.on('click', function() {
        if (sidebar.hasClass('show')) {
            toggleMenu();
        }
    });
}
