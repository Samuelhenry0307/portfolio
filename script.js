$(function(){
  // theme toggle (remembered)
  var t=localStorage.getItem('theme')||'dark';
  $('html').attr('data-theme',t);
  $('#theme').text(t==='dark'?'☀':'☾').on('click',function(){
    t=t==='dark'?'light':'dark';$('html').attr('data-theme',t);
    localStorage.setItem('theme',t);$(this).text(t==='dark'?'☀':'☾');
  });
  // active nav link
  var p=location.pathname.split('/').pop()||'index.html';
  $('nav a.l').each(function(){if($(this).attr('href')===p)$(this).addClass('on')});
  // scroll reveal
  function rv(){$('.rv').each(function(){
    if($(this).offset().top<$(window).scrollTop()+$(window).height()-40){
      $(this).addClass('in');
      $(this).find('.bar i').each(function(){$(this).css('width',$(this).data('w')+'%')});
    }})}
  $(window).on('scroll',rv);rv();
  // typing effect
  var words=['Web Developer','Problem Solver','Fast Learner'],w=0,c=0,del=false,$t=$('.type span');
  if($t.length)(function tick(){
    var s=words[w];c+=del?-1:1;$t.text(s.slice(0,c));
    var d=del?45:90;
    if(!del&&c===s.length){del=true;d=1300}
    else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}
    setTimeout(tick,d);
  })();
  // count-up stats
  $('.count').each(function(){var $e=$(this),n=+$e.data('n');
    $({v:0}).animate({v:n},{duration:1400,step:function(v){$e.text(Math.floor(v))},complete:function(){$e.text(n)}})});
  // contact form validation
  $('#cf').on('submit',function(e){
    e.preventDefault();var ok=true;$('.err').text('');$('#ok').hide();
    var n=$('#n').val().trim(),m=$('#m').val().trim(),g=$('#g').val().trim();
    if(n.length<2){$('#en').text('Please enter your name.');ok=false}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){$('#em').text('Enter a valid email address.');ok=false}
    if(g.length<10){$('#eg').text('Message must be at least 10 characters.');ok=false}
    if(ok){this.reset();$('#ok').fadeIn()}
  });
});
