// ===== Header shrinks on scroll (same behaviour as the original site) =====
(function () {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  function onScroll() {
    nav.classList.toggle('shrink', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ===== Registration form validation (contact_us.html) =====
(function () {
  const form = document.getElementById('regForm');
  if (!form) return;
  const msg = document.getElementById('formMessage');

  function setError(el, text) {
    const holder = el.closest('div, fieldset');
    const p = holder.querySelector('.field-error');
    if (text) {
      p.textContent = text;
      p.classList.remove('hidden');
      if (el.classList) { el.classList.remove('border-neutral-400'); el.classList.add('border-red-600'); }
    } else {
      p.textContent = '';
      p.classList.add('hidden');
      if (el.classList) { el.classList.remove('border-red-600'); el.classList.add('border-neutral-400'); }
    }
  }

  function showMessage(text, ok) {
    msg.textContent = text;
    msg.classList.remove('hidden', 'bg-red-100', 'text-red-800', 'bg-emerald-100', 'text-emerald-800');
    msg.classList.add(...(ok ? ['bg-emerald-100', 'text-emerald-800'] : ['bg-red-100', 'text-red-800']));
    msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function validate() {
    let valid = true;
    const f = form.elements;

    const checks = [
      [f.fullName, () => f.fullName.value.trim() === '' ? 'Full name is required.' : ''],
      [f.nim, () => {
        const v = f.nim.value.trim();
        if (v === '') return 'Student ID (NIM) is required.';
        return '';
      }],
      [f.email, () => {
        const v = f.email.value.trim();
        if (v === '') return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email, e.g. name@example.com.';
        return '';
      }],
      [f.faculty, () => f.faculty.value === '' ? 'Please select a faculty/major.' : ''],
      [f.dob, () => {
        if (f.dob.value === '') return 'Date of birth is required.';
        if (new Date(f.dob.value) > new Date()) return 'Date of birth cannot be in the future.';
        return '';
      }],
      [f.address, () => f.address.value.trim() === '' ? 'Address is required.' : ''],
      [f.phone, () => {
        const v = f.phone.value.trim();
        if (v === '') return 'Phone number is required.';
        if (!/^\d+$/.test(v)) return 'Phone number must contain digits only.';
        if (v.length < 10) return 'Phone number must be at least 10 digits.';
        if (v.length > 15) return 'Phone number must be at most 15 digits.';
        return '';
      }]
    ];

    checks.forEach(function (c) {
      const error = c[1]();
      setError(c[0], error);
      if (error) valid = false;
    });

    // Gender radios
    const genderChecked = form.querySelector('input[name="gender"]:checked');
    const genderHolder = form.querySelector('input[name="gender"]');
    const gp = genderHolder.closest('fieldset').querySelector('.field-error');
    if (!genderChecked) {
      gp.textContent = 'Please select a gender.';
      gp.classList.remove('hidden');
      valid = false;
    } else {
      gp.textContent = '';
      gp.classList.add('hidden');
    }
    return valid;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (validate()) {
      showMessage('Validation successful. This is a demonstration form; no data was sent or stored.', true);
      form.reset();
    } else {
      showMessage('Please fix the errors highlighted below and try again.', false);
    }
  });
})();

// ===== Fetch post (posts.html) =====
(function () {
  const status = document.getElementById('postStatus');
  const card = document.getElementById('postCard');
  if (!status || !card) return;

  const POST_ID = 20; // last two digits of NIM (20)
  const url = 'https://jsonplaceholder.typicode.com/posts/' + POST_ID;

  fetch(url)
    .then(function (res) {
      if (!res.ok) throw new Error('Server responded with status ' + res.status);
      return res.json();
    })
    .then(function (post) {
      if (!post || !post.id) throw new Error('No post was returned.');
      document.getElementById('postId').textContent = post.id;
      document.getElementById('postTitle').textContent = post.title;
      document.getElementById('postBody').textContent = post.body;
      status.classList.add('hidden');
      card.classList.remove('hidden');
    })
    .catch(function (err) {
      status.textContent = 'Failed to load the post: ' + err.message + ' Please check your connection and try again.';
      status.classList.remove('bg-neutral-100', 'text-neutral-700');
      status.classList.add('bg-red-100', 'text-red-800');
    });
})();
