// scripts.js — control de modales y utilidades UI
$(function(){
  // Al hacer click en .open-modal: cargar video y abrir modal
  var videoModalEl = $('#videoModal');
  var videoFrame = $('#videoFrame');

  $('.open-modal').on('click', function(e){
    e.preventDefault();
    var videoUrl = $(this).data('video');
    if(!videoUrl) return;
    // setear src con autoplay
    var src = videoUrl.indexOf('?') === -1 ? videoUrl + '?autoplay=1' : videoUrl + '&autoplay=1';
    videoFrame.attr('src', src);
    // mostrar modal
    var bm = new bootstrap.Modal(document.getElementById('videoModal'));
    bm.show();
  });
  // Al cerrar el modal, limpiar src para detener el video
  videoModalEl.on('hidden.bs.modal', function(){
    videoFrame.attr('src','');
  });
  // Deshabilitar anclas inválidas en el navbar
  $('.navbar a.nav-link').each(function(){
    var href = $(this).attr('href');
    if(href && href.startsWith('#')){
      var target = $(href);
      if(target.length === 0){
        $(this).addClass('disabled').attr('aria-disabled','true');
      }
    }
  });

  // Smooth scroll para anclas internas
  $('a[href^="#"]').on('click', function(e){
    var target = this.hash;
    if(target && $(target).length){
      e.preventDefault();
      $('html, body').animate({scrollTop: $(target).offset().top - 70}, 500);
    }
  });
});
