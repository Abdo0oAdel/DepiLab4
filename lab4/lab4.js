function loadSection(sectionFile) {
	fetch(sectionFile)
		.then(response => response.text())
		.then(html => {
			const tempDiv = document.createElement('div');
			tempDiv.innerHTML = html;
			const section = tempDiv.querySelector('section');
			document.getElementById('mainContent').innerHTML = section ? section.outerHTML : html;
		});
}

document.querySelectorAll('nav a[data-section]').forEach(link => {
	link.addEventListener('click', function(e) {
		e.preventDefault();
		const sectionFile = this.getAttribute('data-section');
		loadSection(sectionFile);
	});
});


window.addEventListener('DOMContentLoaded', () => {
	loadSection('studentGrade.html');
});

let student

function capitalize(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}

function showError(msg) {
	let errorDiv = document.getElementById('formError');
	if (!errorDiv) {
		errorDiv = document.createElement('div');
		errorDiv.id = 'formError';
		errorDiv.style.color = 'red';
		errorDiv.style.margin = '8px 0';
		const form = document.querySelector('.studentGrade form');
		form.parentNode.insertBefore(errorDiv, form.nextSibling);
	}
	errorDiv.textContent = msg;
}

function clearError() {
	const errorDiv = document.getElementById('formError');
	if (errorDiv) errorDiv.textContent = '';
}

function renderTable() {
	const tbody = document.getElementById('studentTable');
	if (!tbody) return;
	let filtered = [...students];
	const filter = document.getElementById('filter')?.value;
	if (filter === 'failed') {
		filtered = filtered.filter(s => s.grade < 60);
	} else if (filter === 'passed') {
		filtered = filtered.filter(s => s.grade >= 60);
	}
	const sort = document.getElementById('sort')?.value;
	const sortType = document.getElementById('sortType')?.value || 'asc';
	if (sort) {
		if (sort === 'name') {
			filtered = filtered.slice().sort((a, b) => {
				return sortType === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
			});
		} else if (sort === 'grade') {
			filtered = filtered.slice().sort((a, b) => {
				return sortType === 'asc' ? a.grade - b.grade : b.grade - a.grade;
			});
		}
	}
	tbody.innerHTML = '';
	filtered.forEach((student, idx) => {
		const tr = document.createElement('tr');
		tr.innerHTML = `
			<td>${student.name}</td>
			<td>${student.grade}</td>
			<td><button data-del="${idx}" title="Delete"><i class="fa fa-trash"></i></button></td>
		`;
		tbody.appendChild(tr);
	});
}

function setupStudentForm() {
	const main = document.getElementById('mainContent');
	if (!main.querySelector('.studentGrade')) return;
	const form = main.querySelector('.studentGrade form');
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		clearError();
		let name = form.studentName.value.trim();
		let grade = form.studentGrade.value.trim();
		name = capitalize(name);
		if (!name) {
			showError('Student name cannot be empty.');
			return;
		}
		if (students.some(s => s.name === name)) {
			showError('Student name already exists.');
			return;
		}
		grade = Number(grade);
		if (isNaN(grade) || grade < 0 || grade > 100) {
			showError('Student grade must be between 0 and 100.');
			return;
		}
		students.push({ name, grade });
		form.reset();
		renderTable();
	});

	main.querySelector('tbody').addEventListener('click', function(e) {
		if (e.target.closest('button[data-del]')) {
			const idx = e.target.closest('button').getAttribute('data-del');
			students.splice(idx, 1);
			renderTable();
		}
	});

	main.querySelector('#filter').addEventListener('change', renderTable);
	main.querySelector('#sort').addEventListener('change', renderTable);
	const sortTypeDropdown = main.querySelector('#sortType');
	if (sortTypeDropdown) {
		sortTypeDropdown.addEventListener('change', renderTable);
	}
}

const origLoadSection = loadSection;
loadSection = function(sectionFile) {
	fetch(sectionFile)
		.then(response => response.text())
		.then(html => {
			const tempDiv = document.createElement('div');
			tempDiv.innerHTML = html;
			const section = tempDiv.querySelector('section');
			document.getElementById('mainContent').innerHTML = section ? section.outerHTML : html;
			if (sectionFile === 'studentGrade.html') {
				setTimeout(setupStudentForm, 0);
			}
			if (sectionFile === 'threeDivElements.html') {
				setTimeout(initThreeDivElements, 0);
			}
			if (sectionFile === 'toDoList.html') {
				setTimeout(initToDoList, 0);
			}
			if (sectionFile === 'fallenEggGame.html') {
				setTimeout(initFallenEggGame, 0);
			}
		});
};

function initFallenEggGame() {
	const section = document.querySelector('.fallen-egg-game');
	if (!section) return;
	section.innerHTML = '';
	const gameArea = document.createElement('div');
	gameArea.style.position = 'relative';
	gameArea.style.width = '100vw';
	gameArea.style.height = '500px';
	gameArea.style.margin = '40px 0';
	gameArea.style.background = '#f7f7f7';
	gameArea.style.border = '2px solid #ccc';
	gameArea.style.overflow = 'hidden';
	section.appendChild(gameArea);

	// Basket image
	const basket = document.createElement('img');
	basket.src = 'Basket.png';
	basket.alt = 'Basket';
	basket.style.position = 'absolute';
	basket.style.bottom = '20px';
	// Center basket horizontally at start
	basket.style.left = (window.innerWidth / 2 - 40) + 'px';
	basket.style.width = '80px';
	basket.style.height = '40px';
	basket.style.transition = 'left 0.1s';
	basket.style.zIndex = '3';
	gameArea.appendChild(basket);

	gameArea.addEventListener('mousemove', function(e) {
		const rect = gameArea.getBoundingClientRect();
		let x = e.clientX - rect.left - basket.offsetWidth / 2;
		x = Math.max(0, Math.min(x, gameArea.offsetWidth - basket.offsetWidth));
		basket.style.left = x + 'px';
	});

	function dropEgg() {
		const egg = document.createElement('img');
		egg.src = 'egg.png';
		egg.alt = 'Egg';
		egg.style.position = 'absolute';
		egg.style.top = '0px';
		egg.style.left = Math.floor(Math.random() * (gameArea.offsetWidth - 40)) + 'px';
		egg.style.width = '40px';
		egg.style.height = '50px';
		egg.style.zIndex = '2';
		gameArea.appendChild(egg);

		let top = 0;
		let falling = true;
		let broken = false;
		const fallSpeed = 3 + Math.random() * 2;

		function animate() {
			if (!falling) return;
			top += fallSpeed;
			egg.style.top = top + 'px';
			const eggRect = egg.getBoundingClientRect();
			const basketRect = basket.getBoundingClientRect();
			if (
				eggRect.bottom >= basketRect.top &&
				eggRect.left < basketRect.right &&
				eggRect.right > basketRect.left &&
				eggRect.bottom <= basketRect.bottom + 10
			) {
				falling = false;
				egg.remove();
				setTimeout(dropEgg, 700);
				return;
			}
			if (top + egg.offsetHeight >= gameArea.offsetHeight - 10 && !broken) {
				falling = false;
				broken = true;
				egg.src = 'broken-egg.jpeg';
				egg.style.height = '40px';
				egg.style.width = '50px';
				egg.style.transform = 'rotate(20deg) scaleY(0.7)';
				setTimeout(() => {
					egg.remove();
					dropEgg();
				}, 700);
				return;
			}
			requestAnimationFrame(animate);
		}
		animate();
	}
	dropEgg();
}

function initToDoList() {
	const todoList = document.getElementById('todoList');
	const todoForm = document.getElementById('todoForm');
	const todoInput = document.getElementById('todoInput');
	if (!todoList || !todoForm || !todoInput) return;

	todoForm.addEventListener('submit', function(e) {
		e.preventDefault();
		const value = todoInput.value.trim();
		if (!value) return;
		const tr = document.createElement('tr');
		tr.innerHTML = `
			<td><input type="checkbox" class="todo-checkbox"></td>
			<td class="todo-task">${value}</td>
			<td><button class="delete-todo"><i class="fa-solid fa-trash-can"></i></button></td>
		`;
		todoList.appendChild(tr);
		todoInput.value = '';
	});

	todoList.addEventListener('click', function(e) {
		if (e.target.closest('.delete-todo')) {
			const tr = e.target.closest('tr');
			if (tr) tr.remove();
		}
	});

	todoList.addEventListener('change', function(e) {
		if (e.target.classList.contains('todo-checkbox')) {
			const tdTask = e.target.closest('tr').querySelector('.todo-task');
			if (e.target.checked) {
				if (!tdTask.querySelector('del')) {
					tdTask.innerHTML = `<del>${tdTask.textContent}</del>`;
				}
			} else {
				const del = tdTask.querySelector('del');
				if (del) {
					tdTask.textContent = del.textContent;
				}
			}
		}
	});
}

function initThreeDivElements() {
	let boxCounter = 3;
	const boxContainer = document.getElementById('boxContainer');
	const resetBtn = document.getElementById('resetBtn');
	if (!boxContainer || !resetBtn) return;

	boxContainer.replaceWith(boxContainer.cloneNode(true));
	const newBoxContainer = document.getElementById('boxContainer');
	resetBtn.replaceWith(resetBtn.cloneNode(true));
	const newResetBtn = document.getElementById('resetBtn');

	newBoxContainer.addEventListener('click', function(event) {
		const clickedBox = event.target.closest('.box');
		if (clickedBox && clickedBox.classList.contains('clickable')) {
			createBoxCopy(clickedBox);
			makeBoxUnclickable(clickedBox);
		}
	});

	newResetBtn.addEventListener('click', resetAllBoxes);

	function createBoxCopy(originalBox) {
		const newBox = originalBox.cloneNode(false);
		boxCounter++;
		newBox.id = `box${boxCounter}`;
		newBox.setAttribute('data-box-number', boxCounter);
		const color = originalBox.getAttribute('data-color');
		newBox.setAttribute('data-color', color);
		newBox.className = `box clickable new-box ${color}`;
		newBoxContainer.appendChild(newBox);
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
		const allBoxes = newBoxContainer.querySelectorAll('.box');
		allBoxes.forEach(box => {
			const boxNumber = parseInt(box.getAttribute('data-box-number'));
			if (boxNumber > 3) {
				box.remove();
			}
		});
		const originalBoxes = newBoxContainer.querySelectorAll('.box[data-box-number="1"], .box[data-box-number="2"], .box[data-box-number="3"]');
		originalBoxes.forEach(box => {
			box.classList.remove('unclickable');
			box.classList.add('clickable');
			const color = box.getAttribute('data-color');
			if (color === 'red') box.style.backgroundColor = '#ff0000';
			if (color === 'green') box.style.backgroundColor = '#00ff00';
			if (color === 'blue') box.style.backgroundColor = '#0000ff';
		});
		boxCounter = 3;
	}
}