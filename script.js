/*모든 이미지 선택하기*/document.querySelectorAll("img").forEach(img => {
    let scale = 1;/*기본 이미지 사이즈 정하기 1은 원본 사이즈*/

    img.addEventListener("wheel", function(e) {
        e.preventDefault();

        scale += e.deltaY < 0 ? 0.05 : -0.05;

        scale = Math.min(Math.max(scale, 0.5), 50);

        img.style.transform = `scale(${scale})`;
    }, { passive: false });
});