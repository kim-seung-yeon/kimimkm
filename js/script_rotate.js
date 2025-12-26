
var scene = document.getElementById('js-scene');
var parallax = new Parallax(scene);


document.addEventListener('mousemove', (e) => {
    const centerX = window.innerWidth /2;
    const centerY = window.innerHeight /2;


    const wrappers = document.querySelectorAll('.rotateWrapper');

    wrappers.forEach(wrappers, idx) => {
        const offsetX = e.clientX - centerX;
        const offsetY = e.clientY - centerY;
        const ratateVAl = (offsetX = offsetY) * 0.01;
        wrappers.style.tranform = `rotate(${rotateVal}deg)`;
    }
})


// scene.style.left = (window.innerWidth / 2) + 'px';
// scene.style.top = (window.innerHeight / 2) + 'px';
// scene.style.transform = 'translate(-50%, -50%)';

