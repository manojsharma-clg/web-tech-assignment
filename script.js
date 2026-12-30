$(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  $('nav a[href="' + page + '"]').addClass('active');

  // Rotate the words in the headline
  const words = ['IoT systems', 'web apps', 'Java solutions'];
  let i = 0;
  setInterval(function () {
    $('#typed').fadeOut(300, function () {
      i = (i + 1) % words.length;
      $(this).text(words[i]).fadeIn(300);
    });
  }, 2200);
});
