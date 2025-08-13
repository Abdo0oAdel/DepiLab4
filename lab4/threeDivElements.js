
document.addEventListener('DOMContentLoaded', function() {
    let boxCounter = 3;
    const boxContainer = document.getElementById('boxContainer');
    const resetBtn = document.getElementById('resetBtn');

    boxContainer.addEventListener('click', function(event) {
        const clickedBox = event.target.closest('.box');
        if (clickedBox && clickedBox.classList.contains('clickable')) {
            createBoxCopy(clickedBox);
            makeBoxUnclickable(clickedBox);
        }
    });

    resetBtn.addEventListener('click', resetAllBoxes);

    function createBoxCopy(originalBox) {
        const newBox = originalBox.cloneNode(false);
        boxCounter++;
        newBox.id = `box${boxCounter}`;
        newBox.setAttribute('data-box-number', boxCounter);
        const color = originalBox.getAttribute('data-color');
        newBox.setAttribute('data-color', color);
        newBox.className = `box clickable new-box ${color}`;
        boxContainer.appendChild(newBox);
        setTimeout(() => {
            newBox.classList.remove('new-box');
        }, 300);
    }


    function makeBoxUnclickable(box) {
        box.classList.remove('clickable');
        box.classList.add('unclickable');
        const color = box.getAttribute('data-color');
        let disabledColor = '#bdbdbd';
        if (color === 'red') disabledColor = '#ffb3b3';
        if (color === 'green') disabledColor = '#b3ffb3';
        if (color === 'blue') disabledColor = '#b3b3ff';
        box.style.backgroundColor = disabledColor;
    }

    function resetAllBoxes() {
        const allBoxes = boxContainer.querySelectorAll('.box');
        allBoxes.forEach(box => {
            const boxNumber = parseInt(box.getAttribute('data-box-number'));
            if (boxNumber > 3) {
                box.remove();
            }
        });
        const originalBoxes = boxContainer.querySelectorAll('.box[data-box-number="1"], .box[data-box-number="2"], .box[data-box-number="3"]');
        originalBoxes.forEach(box => {
            box.classList.remove('unclickable');
            box.classList.add('clickable');
            // Restore original color
            const color = box.getAttribute('data-color');
            if (color === 'red') box.style.backgroundColor = '#ff0000';
            if (color === 'green') box.style.backgroundColor = '#00ff00';
            if (color === 'blue') box.style.backgroundColor = '#0000ff';
        });
        boxCounter = 3;
    }
});

