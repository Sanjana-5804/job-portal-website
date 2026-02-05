// API Base URL
        const API_BASE_URL = 'http://localhost:3000/api';
        
        // Authentication Modal Functions
        async function toggleAuthModal(type = null) {
            const modal = document.getElementById('authModal');
            modal.classList.toggle('hidden');
            
            if (type === 'login') {
                switchAuthTab('login');
            } else if (type === 'register') {
                switchAuthTab('register');
            }
        }

        function switchAuthTab(tab) {
            const loginTab = document.getElementById('loginTab');
            const registerTab = document.getElementById('registerTab');
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            const authModalTitle = document.getElementById('authModalTitle');

            if (tab === 'login') {
                loginTab.classList.add('border-indigo-600');
                loginTab.classList.remove('text-gray-500');
                registerTab.classList.remove('border-indigo-600');
                registerTab.classList.add('text-gray-500');
                loginForm.classList.remove('hidden');
                registerForm.classList.add('hidden');
                authModalTitle.textContent = 'Login';
            } else {
                registerTab.classList.add('border-indigo-600');
                registerTab.classList.remove('text-gray-500');
                loginTab.classList.remove('border-indigo-600');
                loginTab.classList.add('text-gray-500');
                registerForm.classList.remove('hidden');
                loginForm.classList.add('hidden');
                authModalTitle.textContent = 'Register';
            }
        }

        // Form Submission Handling
        document.getElementById('loginForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            try {
                const response = await fetch(`${API_BASE_URL}/auth/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });
                
                const data = await response.json();
                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    window.location.href = '/dashboard';
                } else {
                    alert(data.message || 'Login failed');
                }
            } catch (err) {
                alert('Error communicating with server');
            }
        });

        document.getElementById('registerForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            const formData = {
                name: document.getElementById('registerName').value,
                email: document.getElementById('registerEmail').value,
                password: document.getElementById('registerPassword').value,
                userType: document.querySelector('input[name="userType"]:checked').value
            };
            
            try {
                const response = await fetch(`${API_BASE_URL}/auth/register`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });
                
                const data = await response.json();
                if (response.ok) {
                    alert('Registration successful! Please login');
                    toggleAuthModal();
                } else {
                    alert(data.message || 'Registration failed');
                }
            } catch (err) {
                alert('Error communicating with server');
            }
        });

        // Check authentication status
        function checkAuth() {
            if (authToken) {
                document.getElementById('authButtons').classList.add('hidden');
                document.getElementById('userMenu').classList.remove('hidden');
            }
        }
        
        // Logout function
        function logout() {
            localStorage.removeItem('token');
            authToken = '';
            document.getElementById('authButtons').classList.remove('hidden');
            document.getElementById('userMenu').classList.add('hidden');
        }
        
        // Initialize auth check
        checkAuth();
        
        // Category Filtering
        document.querySelectorAll('.category-tag').forEach(button => {
            button.addEventListener('click', function() {
                document.querySelector('.active-category').classList.remove('active-category');
                this.classList.add('active-category');
                
            });
        });
