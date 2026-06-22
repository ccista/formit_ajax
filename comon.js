document.addEventListener('formit:success', function (event) {
    Fancybox.close();

    setTimeout(() => {
        Fancybox.show([{
            src: '#success',
            type: 'inline'
        }]);
    }, 100);
});
