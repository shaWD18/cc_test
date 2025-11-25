import { supabase } from './supabaseClient.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('resetForm');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();

    if (!email) {
      alert('Please enter your email.');
      return;
    }

    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/src/ChangePassword.html`,
      });

      if (error) {
        alert('Error sending reset email: ' + error.message);
        console.error(error);
        return;
      }

      alert('Password reset email sent! Please check your inbox.');
      form.reset();

    } catch (err) {
      console.error('Unexpected error:', err);
      alert('Unexpected error: ' + err.message);
    }
  });
});
