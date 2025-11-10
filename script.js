(function () {
	// Data to populate the dropdown
	const subjects = [
		'Mathematics',
		'Science',
		'History',
		'Geography',
		'Computer Science'
	];

	// Populate the <select> with options
	function populateSubjects() {
		const select = document.getElementById('subject-select');
		if (!select) return;
		subjects.forEach((s) => {
			const opt = document.createElement('option');
			opt.value = s;
			opt.textContent = s;
			select.appendChild(opt);
		});
	}

	// Handle age form submit
	function handleAgeForm(e) {
		e.preventDefault();
		const ageInput = document.getElementById('input1');
		const out = document.getElementById('age-result');
		const age = parseInt(ageInput.value, 10);
		if (Number.isNaN(age)) {
			out.textContent = 'Please enter a valid age.';
			return;
		}
		if (age >= 18) {
			out.textContent = 'You are eligible to cast your vote.';
		} else {
			out.textContent = 'You are not eligible to cast your vote.';
		}
	}

	// Show selected subject
	function showSelectedSubject(e) {
		e.preventDefault();
		const select = document.getElementById('subject-select');
		const out = document.getElementById('subject-result');
		if (!select || !out) return;
		out.textContent = `Selected subject: ${select.value}`;
	}

	// Wire up event listeners
	document.addEventListener('DOMContentLoaded', function () {
		populateSubjects();
		const ageForm = document.getElementById('age-form');
		if (ageForm) ageForm.addEventListener('submit', handleAgeForm);
		const showBtn = document.getElementById('show-subject');
		if (showBtn) showBtn.addEventListener('click', showSelectedSubject);
	});
})();

