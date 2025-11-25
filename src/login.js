import { supabase } from './supabaseClient.js';

document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const eyeOffIcon = document.getElementById('eyeOffIcon');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                eyeIcon.classList.remove('hidden');
                eyeOffIcon.classList.add('hidden');
            } else {
                passwordInput.type = 'password';
                eyeIcon.classList.add('hidden');
                eyeOffIcon.classList.remove('hidden');
            }
        });
    }
});

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!import.meta.env.VITE_SUPABASE_KEY) {
        alert('Supabase key missing! Check .env and restart server.');
        return;
    }

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            alert('Login failed: ' + error.message);
            return;
        }

        if (!data || !data.user) {
            alert('Login failed: No user data returned.');
            return;
        }

        const userId = data.user.id;

        // Fetch first name, last name, username
        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('first_name, last_name, username')
            .eq('id', userId)
            .single();

        if (userError || !userData) {
            alert('User data not found in users table.');
            return;
        }

        // Save user info in localStorage
        localStorage.setItem("userId", userId);
        localStorage.setItem("firstName", userData.first_name);
        localStorage.setItem("lastName", userData.last_name);
        localStorage.setItem("username", userData.username);

        // Redirect to dashboard
        window.location.href = '/src/UserDashboard.html';

    } catch (err) {
        alert('Unexpected error: ' + err.message);
    }
});